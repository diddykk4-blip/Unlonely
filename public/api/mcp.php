<?php
/**
 * Read-only Model Context Protocol (MCP) Streamable HTTP Endpoint for Unlonely.
 * Exposes public companionship service details, FAQs, and page navigation tools.
 */

header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Accept, Mcp-Session-Id");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode([
        "name" => "unlonely",
        "version" => "1.0.0",
        "protocolVersion" => "2025-03-26",
        "description" => "Unlonely non-medical UK companionship MCP endpoint. Send JSON-RPC 2.0 POST requests.",
        "capabilities" => [
            "tools" => ["listChanged" => false],
            "resources" => ["subscribe" => false, "listChanged" => false]
        ],
        "documentation" => "https://unlonely.uk/llms.txt"
    ], JSON_UNESCAPED_SLASHES);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["error" => "Method Not Allowed"]);
    exit;
}

$raw = file_get_contents('php://input');
$req = json_decode($raw, true);

if (!$req || !isset($req['method'])) {
    http_response_code(400);
    echo json_encode([
        "jsonrpc" => "2.0",
        "id" => $req['id'] ?? null,
        "error" => ["code" => -32600, "message" => "Invalid JSON-RPC request"]
    ]);
    exit;
}

$id = $req['id'] ?? null;
$method = $req['method'];
$params = $req['params'] ?? [];

$tools = [
    [
        "name" => "get_services",
        "description" => "Get details of Unlonely's non-medical companionship services, who we support, and safeguarding standards.",
        "inputSchema" => [
            "type" => "object",
            "properties" => new stdClass(),
            "additionalProperties" => false
        ]
    ],
    [
        "name" => "get_faqs",
        "description" => "Get frequently asked questions and verified answers about Unlonely companionship, DBS checks, booking for family, and cancellations.",
        "inputSchema" => [
            "type" => "object",
            "properties" => new stdClass(),
            "additionalProperties" => false
        ]
    ],
    [
        "name" => "get_contact_info",
        "description" => "Get Unlonely's official contact emails, telephone number, registered office, and page links.",
        "inputSchema" => [
            "type" => "object",
            "properties" => new stdClass(),
            "additionalProperties" => false
        ]
    ]
];

$servicesData = [
    "serviceName" => "Unlonely",
    "tagline" => "Alone No More.",
    "nonMedicalNotice" => "Unlonely provides non-clinical social companionship. We do not provide medical care, nursing, personal care (washing/dressing), medication administration, childcare, counselling, or emergency response.",
    "services" => [
        ["name" => "Friendly Home Visits", "description" => "Tea, conversation, or sharing a hobby in the comfort of home."],
        ["name" => "Outings & Walks", "description" => "Accompaniment to local parks, museums, cafés, or neighbourhood strolls."],
        ["name" => "Phone & Video Calls", "description" => "Regular check-ins and meaningful conversations remotely."],
        ["name" => "Shopping Trips", "description" => "Friendly accompaniment to shops and help carrying bags."],
        ["name" => "Appointment Accompaniment", "description" => "Non-medical support for appointments so you never go alone."],
        ["name" => "Post-Op Recovery Companionship", "description" => "Practical, non-medical companionship, light meal prep, prescription collection, and lifts to physiotherapy during the first weeks home from surgery."]
    ],
    "safeguarding" => "All companions undergo Enhanced DBS checks, safeguarding training, identity verification, and reference checks. No long-term contracts."
];

$faqsData = [
    ["question" => "Is Unlonely a care agency?", "answer" => "No. Unlonely is a non-clinical companionship service. We do not provide personal care, medication support, childcare, counselling, clinical services or emergency response."],
    ["question" => "How are companions checked?", "answer" => "Every companion completes an Enhanced DBS check, safeguarding training and two reference checks."],
    ["question" => "Can I arrange companionship for someone else?", "answer" => "Yes. Families and carers can arrange companionship on behalf of someone, with their consent and authority confirmed during the enquiry."],
    ["question" => "What happens if I want to cancel?", "answer" => "There are no joining fees and no long-term contracts. Cancellation and refund details are confirmed during your membership conversation and set out in our Terms of Service (48 hours advance notice for free cancellation/rescheduling)."]
];

$contactData = [
    "legalEntity" => "Unlonely Ltd",
    "registeredOffice" => "20 Belsham Street, Hackney, London, E9 6NG, United Kingdom",
    "telephone" => "+44 20 4652 0388",
    "emails" => [
        "generalSupportAndPrivacy" => "support@unlonely.uk",
        "findCompanionEnquiries" => "enquiries@unlonely.uk",
        "companionApplications" => "recruitments@unlonely.uk"
    ],
    "urls" => [
        "home" => "https://unlonely.uk/",
        "findCompanion" => "https://unlonely.uk/find-a-companion",
        "becomeCompanion" => "https://unlonely.uk/become-a-companion",
        "recovery" => "https://unlonely.uk/recovery",
        "services" => "https://unlonely.uk/services",
        "about" => "https://unlonely.uk/about",
        "contact" => "https://unlonely.uk/contact",
        "privacyPolicy" => "https://unlonely.uk/privacy-policy",
        "termsOfService" => "https://unlonely.uk/terms-of-service"
    ]
];

switch ($method) {
    case 'initialize':
        echo json_encode([
            "jsonrpc" => "2.0",
            "id" => $id,
            "result" => [
                "protocolVersion" => "2025-03-26",
                "capabilities" => [
                    "tools" => ["listChanged" => false],
                    "resources" => ["subscribe" => false, "listChanged" => false]
                ],
                "serverInfo" => [
                    "name" => "unlonely",
                    "version" => "1.0.0"
                ]
            ]
        ], JSON_UNESCAPED_SLASHES);
        break;

    case 'notifications/initialized':
        http_response_code(204);
        break;

    case 'ping':
        echo json_encode(["jsonrpc" => "2.0", "id" => $id, "result" => new stdClass()]);
        break;

    case 'tools/list':
        echo json_encode([
            "jsonrpc" => "2.0",
            "id" => $id,
            "result" => ["tools" => $tools]
        ], JSON_UNESCAPED_SLASHES);
        break;

    case 'tools/call':
        $toolName = $params['name'] ?? '';
        if ($toolName === 'get_services') {
            $payload = $servicesData;
        } elseif ($toolName === 'get_faqs') {
            $payload = $faqsData;
        } elseif ($toolName === 'get_contact_info') {
            $payload = $contactData;
        } else {
            echo json_encode([
                "jsonrpc" => "2.0",
                "id" => $id,
                "error" => ["code" => -32601, "message" => "Unknown tool: " . $toolName]
            ]);
            exit;
        }

        echo json_encode([
            "jsonrpc" => "2.0",
            "id" => $id,
            "result" => [
                "content" => [
                    ["type" => "text", "text" => json_encode($payload, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES)]
                ],
                "isError" => false
            ]
        ], JSON_UNESCAPED_SLASHES);
        break;

    case 'resources/list':
        echo json_encode([
            "jsonrpc" => "2.0",
            "id" => $id,
            "result" => [
                "resources" => [
                    [
                        "uri" => "https://unlonely.uk/llms.txt",
                        "name" => "Unlonely LLMs Summary",
                        "mimeType" => "text/markdown"
                    ],
                    [
                        "uri" => "https://unlonely.uk/index.md",
                        "name" => "Unlonely Homepage Markdown",
                        "mimeType" => "text/markdown"
                    ]
                ]
            ]
        ], JSON_UNESCAPED_SLASHES);
        break;

    case 'resources/read':
        $uri = $params['uri'] ?? '';
        if ($uri === 'https://unlonely.uk/llms.txt' && file_exists(__DIR__ . '/../llms.txt')) {
            $text = file_get_contents(__DIR__ . '/../llms.txt');
        } elseif ($uri === 'https://unlonely.uk/index.md' && file_exists(__DIR__ . '/../index.md')) {
            $text = file_get_contents(__DIR__ . '/../index.md');
        } else {
            echo json_encode([
                "jsonrpc" => "2.0",
                "id" => $id,
                "error" => ["code" => -32002, "message" => "Resource not found: " . $uri]
            ]);
            exit;
        }
        echo json_encode([
            "jsonrpc" => "2.0",
            "id" => $id,
            "result" => [
                "contents" => [
                    ["uri" => $uri, "mimeType" => "text/markdown", "text" => $text]
                ]
            ]
        ], JSON_UNESCAPED_SLASHES);
        break;

    default:
        echo json_encode([
            "jsonrpc" => "2.0",
            "id" => $id,
            "error" => ["code" => -32601, "message" => "Method not found: " . $method]
        ]);
        break;
}
