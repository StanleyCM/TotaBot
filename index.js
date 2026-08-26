const {
    Client,
    Events,
    GatewayIntentBits
} = require('discord.js');

require('dotenv').config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildVoiceStates
    ]
});

// Respuestas aleatorias para los saludos
const respuestasHola = [
    'Que onda',
    'Como tan muchacho',
    'Hola muchacho',
    'Hola papi'
];

// Respuestas para "como tan muchacho"
const respuestasMuchachos = [
    'Como ta muchachito',
    'Como tan muchacho',
    'Como ta mamaguevo',
    'Como ta mamañema'
];

let siguienteRespuesta = 0;

// Respuestas aleatorias para "callate"
const respuestasCallate = [
    'Callate mamañema',
    'Callate mamaguevo',
    'Callate azaroso'
];

// Frases que activan las respuestas de "callate"
const frasesCallate = [
    'callate',
    'callate mamaguevo',
    'callate mamanema',
    'callate mamaguevazo'
];

// Palabras que activan el GIF de Tota
const frasesTota = [
    'tota',
    'totita'
];

// Enlace del GIF
const gifTota =
    'https://tenor.com/es/view/kita-beating-off-bocchi-kita-bocchi-the-rock-kita-beating-gif-27377866';

// Convierte el mensaje a minúsculas y elimina tildes y símbolos
function normalizarMensaje(texto) {
    return texto
        .toLowerCase()
        .normalize('NFD')
        .replace(/\p{Diacritic}/gu, '')
        .replace(/[¿?¡!.,]/g, '')
        .replace(/\s+/g, ' ')
        .trim();
}

client.once(Events.ClientReady, bot => {
    console.log(`Tota está online como ${bot.user.tag}`);
});

client.on(Events.MessageCreate, async message => {
    // Evita que el bot responda a otros bots o a sí mismo
    if (message.author.bot) return;

    const contenido = normalizarMensaje(message.content);

    try {
        // Solo responde cuando el mensaje completo es "que"
        if (contenido === 'que') {
            await message.channel.send('so');
            return;
        }

        /*
         * Detecta "hola" y variantes de "holi"
         * en cualquier parte del mensaje.
         */
        const esSaludo =
            /\b(hola|holi\w*)\b/.test(contenido);

        if (esSaludo) {
            const respuestaAleatoria =
                respuestasHola[
                    Math.floor(
                        Math.random() * respuestasHola.length
                    )
                ];

            await message.channel.send(respuestaAleatoria);
            return;
        }

        // Alterna las respuestas de "como tan muchacho"
        if (contenido === 'como tan muchacho') {
            await message.reply(
                respuestasMuchachos[siguienteRespuesta]
            );

            siguienteRespuesta =
                (siguienteRespuesta + 1) %
                respuestasMuchachos.length;

            return;
        }

        // Respuesta aleatoria para las frases de "callate"
        if (frasesCallate.includes(contenido)) {
            const respuestaAleatoria =
                respuestasCallate[
                    Math.floor(
                        Math.random() * respuestasCallate.length
                    )
                ];

            await message.channel.send(respuestaAleatoria);
            return;
        }

        // Envía el GIF cuando el mensaje sea "tota" o "totita"
        if (frasesTota.includes(contenido)) {
            await message.channel.send(gifTota);
            return;
        }
    } catch (error) {
        console.error('Error al responder:', error);
    }
});

if (!process.env.DISCORD_TOKEN) {
    console.error(
        'No se encontró DISCORD_TOKEN en el archivo .env'
    );

    process.exit(1);
}

client.login(process.env.DISCORD_TOKEN)
    .catch(error => {
        console.error('Error al conectar Tota:', error);
    });