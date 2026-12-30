"use client";

import {useChat} from "@ai-sdk/react";
import {useState} from "react";

export default function ChatInterface() {
    // Beheer de chatberichten en communicatie met de chat-API.
    const {
        messages,
        sendMessage,
        status,
        stop,
        error,
        regenerate
    } = useChat();

    // Controleer of een AI-antwoord wordt opgehaald of gegenereerd.
    const isLoading = status === "submitted" || status === "streaming";

    // Houd de waarde van het invoerveld bij.
    const [input, setInput] = useState("");

    return (
        <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col p-4">
            <h1 className="mb-4 text-2xl font-bold">
                BoardGenie
            </h1>

            {/*Venster voor de chatberichten*/}
            <div className="flex-1 space-y-3 overflow-y-auto rounded-lg border border-gray-200 bg-white p-4">
                {messages.length === 0 && (
                    <p className="text-gray-500">
                        Hoi! Ik ben BoardGenie, jouw persoonlijke bordspellenassistent.
                        Waar kan ik je mee helpen?
                    </p>
                )}
                {messages.map((message) => (
                    <div
                        key={message.id}
                        className={
                            message.role === "user"
                                ? "flex justify-end"
                                : "flex justify-start"
                        }
                    >
                        <div
                            className={
                                message.role === "user"
                                    ? "max-w-[80%] whitespace-pre-wrap rounded-lg bg-blue-600 px-4 py-2 text-white"
                                    : "max-w-[80%] whitespace-pre-wrap rounded-lg bg-gray-100 px-4 py-2 text-gray-900"
                            }
                        >
                            {/*Geef de tekstonderdelen van het chatbericht weer.*/}
                            {message.parts.map((part, index) => {
                                if (part.type === "text") {
                                    return <span key={index}>{part.text}</span>;
                                }
                                return null
                            })}
                        </div>
                    </div>
                ))}
                {status === "submitted" && (
                    <p className="animate-pulse text-gray-500">
                        Aan het nadenken...
                    </p>
                )}
            </div>
            {/*Invoerveld en verzendknop voor chatberichten*/}
            <form
                onSubmit={(event) => {
                    event.preventDefault();

                    if (!input.trim() || isLoading) return;

                    sendMessage({text: input});
                    setInput("");
                }}
                className="mt-4 flex gap-2"
            >
                <input
                    type="text"
                    aria-label="Chatbericht"
                    placeholder="Stel je vraag aan BoardGenie..."
                    value={input}
                    onChange={(event) => setInput(event.target.value)}
                    className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-600 focus:outline:none"
                />

                {/*Toon tijdens het genereren een stopknop i.p.v. de verzendknop*/}
                {isLoading ? (
                    <button
                        type="button"
                        onClick={() => stop()}
                        className="rounded-lg bg-gray-700 px-4 py-2 font-semibold text-white hover:bg-gray-800"
                    >
                        Stop
                    </button>
                ) : (
                    <button
                        type="submit"
                        disabled={!input.trim()}
                        className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
                    >
                        Verstuur
                    </button>
                )}
                {/*Toon een foutmelding en biedt de mogelijkheid om opnieuw te proberen.*/}
                {error && (
                    <div
                        role="alert"
                        className="rounded-lg border border-red-200 bg-red-50 p-3 text-red-700"
                    >
                        <p>Er ging iets mis bij het ophalen van het antwoord.</p>
                        <button
                            type="button"
                            onClick={() => regenerate()}
                            className="mt-2 text-sm font-semibold underline"
                        >
                            Opnieuw proberen
                        </button>
                    </div>
                )}
            </form>
        </section>
    );
}

