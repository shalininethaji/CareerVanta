import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useEffect, useRef, useState } from "react";
import API from "../services/api";
import "./AICareerCoach.css";

function AICareerCoach() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const messagesEndRef = useRef(null);

  useEffect(() => {
    loadMessages();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  }, [messages, loading]);

  const loadMessages = async () => {
    try {
      const response = await API.get("/coach");
      setMessages(response.data.messages || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to load your conversation."
      );
    }
  };

  const sendMessage = async (event) => {
    event.preventDefault();

    const message = input.trim();

    if (!message || loading) return;

    setError("");
    setInput("");
    setLoading(true);

    // Show the user's message immediately.
    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        content: message,
        temporary: true,
      },
    ]);

    try {
      const response = await API.post("/coach/message", {
        message,
      });

      // Replace temporary messages with saved conversation.
      setMessages(response.data.messages || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to get a response. Please try again."
      );

      // Remove the temporary message if sending failed.
      setMessages((previous) =>
        previous.filter((item) => !item.temporary)
      );

      setInput(message);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = async () => {
    if (loading || messages.length === 0) return;

    const confirmed = window.confirm(
      "Are you sure you want to clear your conversation?"
    );

    if (!confirmed) return;

    try {
      await API.delete("/coach");
      setMessages([]);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Unable to clear your conversation."
      );
    }
  };

  return (
    <div className="career-coach-page">
      <main className="career-coach-main">
        <header className="career-coach-header">
          <div>
            <span className="career-coach-eyebrow">
              YOUR PERSONAL CAREER GUIDE
            </span>
            <h1>AI Career Coach</h1>
            <p>
              Get personalized guidance for your career journey.
            </p>
          </div>

          <button
            type="button"
            className="coach-clear-btn"
            onClick={clearChat}
            disabled={loading || messages.length === 0}
          >
            Clear chat
          </button>
        </header>

        <section className="coach-chat-card">
          <div className="coach-chat-topbar">
            <div className="coach-avatar">AI</div>
            <div>
              <h2>CareerLens Coach</h2>
              <span>Career guidance assistant</span>
            </div>
            <span className="coach-status">
              <span className="coach-status-dot" />
              Ready to help
            </span>
          </div>

          <div className="coach-messages">
            {messages.length === 0 && (
              <div className="coach-welcome">
                <div className="coach-welcome-icon">✦</div>
                <h2>Let's plan your next career move.</h2>
                <p>
                  Ask about skills, learning roadmaps, resumes,
                  interviews, projects, or job preparation.
                </p>

                <div className="coach-suggestions">
                  {[
                    "Create a career roadmap for me",
                    "How can I improve my resume?",
                    "Help me prepare for interviews",
                    "What skills should I learn next?",
                  ].map((suggestion) => (
                    <button
                      type="button"
                      key={suggestion}
                      onClick={() => setInput(suggestion)}
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((message, index) => (
              <div
                className={`coach-message-row ${
                  message.role === "user"
                    ? "coach-user-row"
                    : "coach-ai-row"
                }`}
                key={message._id || `${message.role}-${index}`}
              >
                {message.role === "assistant" && (
                  <div className="coach-message-avatar">AI</div>
                )}

                <div
                  className={`coach-message-bubble ${
                    message.role === "user"
                      ? "coach-user-bubble"
                      : "coach-ai-bubble"
                  }`}
                >
                  <span className="coach-message-label">
                    {message.role === "user" ? "You" : "Career Coach"}
                  </span>
                  <div className="coach-markdown">
  <ReactMarkdown remarkPlugins={[remarkGfm]}>
    {message.content}
  </ReactMarkdown>
</div>
                </div>
              </div>
            ))}

            {loading && (
              <div className="coach-message-row coach-ai-row">
                <div className="coach-message-avatar">AI</div>
                <div className="coach-message-bubble coach-ai-bubble">
                  <span className="coach-message-label">
                    Career Coach
                  </span>
                  <div className="coach-typing">
                    <span />
                    <span />
                    <span />
                    <small>Thinking...</small>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {error && (
            <div className="coach-error" role="alert">
              {error}
            </div>
          )}

          <form className="coach-input-area" onSubmit={sendMessage}>
            <textarea
              value={input}
              onChange={(event) => setInput(event.target.value)}
              placeholder="Ask your career coach anything..."
              rows={2}
              maxLength={2000}
              disabled={loading}
              onKeyDown={(event) => {
                if (
                  event.key === "Enter" &&
                  !event.shiftKey &&
                  !event.nativeEvent.isComposing
                ) {
                  event.preventDefault();
                  event.currentTarget.form?.requestSubmit();
                }
              }}
            />

            <div className="coach-input-footer">
              <span>Press Enter to send · Shift + Enter for a new line</span>
              <button
                type="submit"
                disabled={loading || !input.trim()}
              >
                {loading ? "Thinking..." : "Send message"}
                {!loading && <span> ↑</span>}
              </button>
            </div>
          </form>
        </section>

        <p className="coach-disclaimer">
          CareerLens provides general career guidance. Review suggestions
          and adapt them to your own goals.
        </p>
      </main>
    </div>
  );
}

export default AICareerCoach;
