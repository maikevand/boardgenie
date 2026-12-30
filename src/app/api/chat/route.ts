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

    // Lees de chatberichten uit de request body
    const {messages}: { messages: UIMessage[] } = await request.json();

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
            originalMessages: messages
        })
    });
}