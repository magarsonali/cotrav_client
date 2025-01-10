import { useEffect, useRef, useState } from 'react';
import IconMessage2 from '../Icon/IconMessage2';

interface Message {
    sender: 'user' | 'bot';
    text: string;
}
// curl ^
//   -H "Authorization: Bearer ZLLQCN57QVZCX3J562SWJA3N7QODUZZV" ^
//   "https://api.wit.ai/message?v=20250109&q="
const WIT_AI_API_KEY = 'ZLLQCN57QVZCX3J562SWJA3N7QODUZZV';

const Setting = () => {
    const [messages, setMessages] = useState<Message[]>([
        { sender: 'bot', text: 'Welcome to Cotrav!' },
        { sender: 'bot', text: 'What can I help you with?' },
    ]);
    const [input, setInput] = useState('');
    const [showCustomizer, setShowCustomizer] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async (e: React.FormEvent) => {
        e.preventDefault();
    
        if (!input.trim()) return;
    
        const newMessage: Message = { sender: "user", text: input }; // Explicitly typed
        setMessages((prevMessages) => [...prevMessages, newMessage]);
    
        setInput(''); // Clear input field
    
        // Call Wit.ai API to process the message
        try {
            const response = await fetch(`https://api.wit.ai/message?v=20250109&q=${encodeURIComponent(input)}`, {
                method: 'POST',
                headers: {
                    Authorization: `Bearer WIT_AI_API_KEY`,
                },
            });
    
            if (!response.ok) {
                throw new Error(`Error with Wit.ai API: ${response.status}`);
            }
    
            const data = await response.json();
            console.log('Wit.ai Response:', data); // Debugging response
    
            const botReply = data.text || "I’m sorry, I didn’t understand that. Can you rephrase?";
            const botMessage: Message = { sender: "bot", text: botReply }; // Explicitly typed
    
            setMessages((prevMessages) => [...prevMessages, botMessage]);
        } catch (err) {
            console.error('Error communicating with Wit.ai:', err);
    
            const errorMessage: Message = {
                sender: "bot",
                text: "Sorry, something went wrong. Please try again later.",
            };
    
            setMessages((prevMessages) => [...prevMessages, errorMessage]);
        }
    };
    

    // const processMessageToWitAI = async (query: string) => {
    //     try {
    //         const response = await fetch(
    //             `https://api.wit.ai/message?v=20250109&q=${encodeURIComponent(query)}`,
    //             {
    //                 method: 'GET',
    //                 headers: {
    //                     Authorization: `Bearer ${WIT_AI_API_KEY}`,
    //                 },
    //             }
    //         );

    //         if (!response.ok) {
    //             throw new Error(`Wit.ai API error: ${response.status}`);
    //         }

    //         const data = await response.json();

    //         // Extract response from Wit.ai
    //         const botResponse = data?.text || 'Sorry, I didn’t understand that.';

    //         // Append bot response to messages
    //         setMessages((prevMessages) => [
    //             ...prevMessages,
    //             { sender: 'bot', text: botResponse },
    //         ]);
    //     } catch (error) {
    //         console.error('Error:', error);
    //         setMessages((prevMessages) => [
    //             ...prevMessages,
    //             { sender: 'bot', text: 'Sorry, something went wrong. Please try again later.' },
    //         ]);
    //     }
    // };

    return (
        <div>
            <div
                className={`${(showCustomizer && '!block') || ''} fixed inset-0 bg-[black]/60 z-[51] hidden transition-[display]`}
                onClick={() => setShowCustomizer(false)}
            ></div>

            <nav
                className={`${
                    (showCustomizer && 'ltr:!right-0 rtl:!left-0') || ''
                } fixed ltr:-right-[400px] rtl:-left-[400px] top-0 bottom-0 w-full max-w-[400px] shadow-[5px_0_25px_0_rgba(94,92,154,0.1)] transition-[right] duration-300 z-[51] dark:bg-black p-4`}
            >
                {!showCustomizer && (
                    <button
                        type="button"
                        className="adjust-meassage absolute chat-ai rtl:-right-12 top-0 bottom-0 my-auto w-12 h-10 flex justify-center items-center text-white cursor-pointer"
                        style={{ backgroundColor: '#785eff' }}
                        onClick={() => setShowCustomizer(!showCustomizer)}
                    >
                        <IconMessage2 className=" w-5 h-5" />
                    </button>
                )}

                <div className="chatbot">
                    <div className="chatbot-header">
                        <div className="flex gap-2">
                            <img src="/assets/images/robot32.svg" alt="Logo" className="w-6 h-6" />
                            <h1 className="text-sm mt-1">Chatbot</h1>
                        </div>
                    </div>
                    <div className="chatbot-messages">
                        {messages.map((msg, index) => (
                            <div
                                key={index}
                                className={`message-container ${
                                    msg.sender === 'user' ? 'user-container' : 'bot-container'
                                }`}
                            >
                                {msg.sender === 'bot' && (
                                    <div
                                        className="robot-icon-container rounded-full h-6 w-6 flex items-center justify-center"
                                        style={{ backgroundColor: '#785eff' }}
                                    >
                                        <img src="/assets/images/robot24.svg" alt="Logo" />
                                    </div>
                                )}
                                <div
                                    className={`chatbot-message ${
                                        msg.sender === 'user' ? 'user-message' : 'bot-message'
                                    }`}
                                >
                                    {msg.text}
                                </div>
                            </div>
                        ))}
                        <div ref={messagesEndRef} />
                    </div>

                    <form className="chatbot-input" onSubmit={handleSendMessage}>
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your message..."
                        />
                        <button type="submit">Send</button>
                    </form>
                </div>
            </nav>
        </div>
    );
};

export default Setting;
