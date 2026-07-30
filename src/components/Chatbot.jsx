function Chatbot() {
  return (
    <section id="chat" className="chat">
      <div className="chat-header">
        <span className="small-title">AI ASSISTANT</span>

        <h2>Talk with CareerCompass AI</h2>

        <p>
          Ask career-related questions, get resume advice, interview
          preparation tips, learning resources, and personalized AI guidance.
        </p>
      </div>

      <div className="chat-container">
        <div className="chat-info">
          <h3>💬 Ask anything like...</h3>

          <ul>
            <li>🎓 Which career is best for me?</li>
            <li>📄 Review my resume</li>
            <li>💼 Help me prepare for interviews</li>
            <li>📚 Suggest free learning resources</li>
            <li>🗺️ Create a learning roadmap</li>
          </ul>

          <div className="ai-note">
            <strong>Powered by Botpress AI</strong>
            <p>
              CareerCompass AI provides instant guidance for students and
              job seekers.
            </p>
          </div>
        </div>

        <div className="chat-window">

          <div className="placeholder">

            <div className="bot-icon">🤖</div>

            <h3>CareerCompass AI is Ready!</h3>

            <p>
              Your AI assistant has been successfully integrated with
              Botpress.
            </p>

            <div className="steps">

              <div>
                <span>①</span>
                Click the blue chat icon
              </div>

              <div>
                <span>②</span>
                Ask your career question
              </div>

              <div>
                <span>③</span>
                Receive AI-powered guidance instantly
              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default Chatbot;