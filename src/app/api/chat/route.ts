import {openai} from "@ai-sdk/openai";
import {
    convertToModelMessages,
    createUIMessageStreamResponse,
    streamText,
    toUIMessageStream,
    type UIMessage
} from "ai";

export async function POST(request: Request) {
    // Controleer of de OpenAI API-key beschikbaar is.
    if (!process.env.OPENAI_API_KEY) {
        return Response.json(
            {error: "OPENAI_API_KEY ontbreekt."},
            {status: 500}
        );
    }

    try {

        // Lees de request body en vang ongeldige JSON op.
        const body = await request.json().catch(() => null);

        // Controleer of de request een niet-lege array met berichten bevat.
        if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
            return Response.json(
                {error: "Ongeldige chatberichten."},
                {status: 400}
            );
        }

        const messages: UIMessage[] = body.messages;

        // Zet de chatberichten om naar berichten voor het AI-model.
        const modelMessages = await convertToModelMessages(messages);

        // Genereer een gestreamed antwoord met het OpenAI-model.
        const result = streamText({
            model: openai("gpt-4o-mini"),
            messages: modelMessages
        });

        // Zet de modelstream om naar een response voor de chatinterface.
        return createUIMessageStreamResponse({
            stream: toUIMessageStream({
                stream: result.stream,
                originalMessages: messages,

                // Handel fouten af die tijdens streaming ontstaan.
                onError: (error) => {
                    console.error("Fout tijdens AI-streaming:", error);
                    return "Er ging iets mis bij het ophalen van een antwoord.";
                }
            })
        });
    } catch (error) {
        console.error("Fout in /api/chat:", error);

        return Response.json(
            {error: "Er ging iets mis bij het ophalen van een antwoord."},
            {status: 500}
        );
    }
}