<?php
// Recebe o formulário "Envie uma mensagem" e manda para o e-mail da empresa.
declare(strict_types=1);

ini_set('display_errors', '0');

const DESTINO = 'autentic.north@outlook.com';
const REMETENTE = 'contato@autenticnorth.com.br';
const LIMITE_POR_VISITANTE = 5;   // a cada 10 minutos
const LIMITE_POR_MINUTO = 8;      // a Hostinger aceita 10 por minuto
const LIMITE_POR_DIA = 90;        // a Hostinger aceita 100 por dia

function responder(int $status, bool $ok, string $mensagem): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode(['ok' => $ok, 'mensagem' => $mensagem], JSON_UNESCAPED_UNICODE);
    exit;
}

function campo(string $nome): string
{
    $valor = $_POST[$nome] ?? '';
    return is_string($valor) && mb_check_encoding($valor, 'UTF-8') ? trim($valor) : '';
}

/** Conta os envios recentes; devolve false quando algum limite foi atingido. */
function dentroDoLimite(string $ip): bool
{
    $arquivo = @fopen(sys_get_temp_dir() . '/autentic-formulario-' . md5(__DIR__) . '.json', 'c+');
    if (!$arquivo || !flock($arquivo, LOCK_EX)) {
        error_log('Formulário do site: não foi possível abrir o controle de limite.');
        return true;
    }
    $agora = time();
    $visitante = hash('sha256', $ip . __DIR__);
    $envios = json_decode((string) stream_get_contents($arquivo), true);
    $envios = array_values(array_filter(is_array($envios) ? $envios : [], fn ($e) => $e[0] > $agora - 86400));
    $noMinuto = count(array_filter($envios, fn ($e) => $e[0] > $agora - 60));
    $doVisitante = count(array_filter($envios, fn ($e) => $e[1] === $visitante && $e[0] > $agora - 600));
    $livre = count($envios) < LIMITE_POR_DIA && $noMinuto < LIMITE_POR_MINUTO && $doVisitante < LIMITE_POR_VISITANTE;
    if ($livre) {
        $envios[] = [$agora, $visitante];
        ftruncate($arquivo, 0);
        rewind($arquivo);
        fwrite($arquivo, json_encode($envios));
    }
    fclose($arquivo);
    return $livre;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    responder(405, false, 'Use o formulário do site.');
}

// Só aceita envios feitos pelo próprio site.
$origem = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
$site = parse_url('http://' . ($_SERVER['HTTP_HOST'] ?? ''), PHP_URL_HOST);
if (!$origem || !$site || strcasecmp($origem, $site) !== 0) {
    responder(403, false, 'Use o formulário do site.');
}

// Campo invisível: gente não preenche, robô sim.
if (campo('website') !== '') {
    responder(200, true, 'Mensagem enviada.');
}

$nome = (string) preg_replace('/[\p{C}\s]+/u', ' ', campo('nome'));
$email = campo('email');
$telefone = (string) preg_replace('/\D/', '', campo('telefone'));
$mensagem = (string) preg_replace('/[^\P{C}\n]/u', '', str_replace(["\r\n", "\r"], "\n", campo('mensagem')));

if (mb_strlen($nome) < 2 || mb_strlen($nome) > 100) {
    responder(422, false, 'Confira o nome.');
}
if (strlen($email) > 150 || !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    responder(422, false, 'Confira o e-mail.');
}
if (!preg_match('/^[1-9]{2}(9\d{8}|[2-5]\d{7})$/', $telefone)) {
    responder(422, false, 'Confira o telefone, com DDD.');
}
if (mb_strlen($mensagem) < 2 || mb_strlen($mensagem) > 5000) {
    responder(422, false, 'Escreva a mensagem (até 5.000 letras).');
}
if (!dentroDoLimite($_SERVER['REMOTE_ADDR'] ?? '')) {
    responder(429, false, 'Muitas mensagens em pouco tempo. Tente de novo daqui a alguns minutos.');
}

$telefoneFormatado = sprintf('(%s) %s-%s', substr($telefone, 0, 2), substr($telefone, 2, -4), substr($telefone, -4));
$quando = (new DateTimeImmutable('now', new DateTimeZone('America/Manaus')))->format('d/m/Y \à\s H:i');
$texto = "Nova mensagem pelo site autenticnorth.com.br\n\n"
    . "Nome: $nome\nE-mail: $email\nTelefone: $telefoneFormatado\n\n"
    . "Mensagem:\n$mensagem\n\n"
    . "Enviada em $quando (horário de Manaus).\n"
    . "Para responder ao cliente, basta responder a este e-mail.\n";

$enviado = mail(
    DESTINO,
    mb_encode_mimeheader('Mensagem do site - ' . $nome, 'UTF-8', 'B', "\r\n"),
    chunk_split(base64_encode($texto)),
    [
        'From' => 'Site Autentic North <' . REMETENTE . '>',
        'Reply-To' => $email,
        'MIME-Version' => '1.0',
        'Content-Type' => 'text/plain; charset=UTF-8',
        'Content-Transfer-Encoding' => 'base64',
    ],
    '-f' . REMETENTE
);

if (!$enviado) {
    error_log('Formulário do site: o servidor recusou o envio do e-mail.');
    responder(502, false, 'Não foi possível enviar agora.');
}
responder(200, true, 'Mensagem enviada.');
