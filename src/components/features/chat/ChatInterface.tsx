// Tijdelijke voorbeeldberichten om de chatinterface te testen.
const messages = [
    {
        id: "1",
        role: "assistant",
        text: "Hoi! Ik ben BoardGenie, jouw persoonlijke bordspellenassistent."
    },
    {
        id: "2",
        role: "user",
        text: "Ik zoek een leuk bordspel voor vier personen."
    },
    {
        id: "3",
        role: "assistant",
        text: "Natuurlijk! Van welk soort bordspellen houd je?"
    }
];

export default function ChatInterface() {
    return (
        <section className="mx-auto flex w-full max-w-2xl flex-1 flex-col p-4">
            <h1 className="mb-4 text-2xl font-bold">
                BoardGenie
            </h1>

            {/*Venster voor de chatberichten*/}
            <div className="flex-1 space-y-3 overflow-y-auto rounded-lg border border-gray-200 bg-white p-4">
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
                            {message.text}
                        </div>
                    </div>
                ))}
            </div>
            {/*Invoerveld en verzendknop voor chatberichten*/}
            <div className="mt-4 flex gap-2">
                <input
                    type="text"
                    aria-label="Chatbericht"
                    placeholder="Stel je vraag aan BoardGenie..."
                    className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-600 focus:outline:none"
                />
                <button
                    type="button"
                    className="rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-700"
                >
                    Verstuur
                </button>
            </div>
        </section>
    );
}

