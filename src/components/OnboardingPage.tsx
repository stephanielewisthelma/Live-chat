
const OnboardingPage = () => {
  return (
    <>
        <div className="onboarding-page-wrap">
            <div className="welcome-box">
                <h2>Welcome to Live Chat</h2>

                <p>Enter your details to join the chat room.</p>

                <div className="input-wrappper">
                    <label htmlFor="name-input">Name or Nickname</label>
                    <input id="name-input" type="text" />
                </div>

                <div className="input-wrappper">
                    <label htmlFor="email-input">Email</label>
                    <input id="email-input" type="text" />
                </div>

                <button className="join-chat">
                    Join Chat
                </button>
            </div>
        </div>
    </>
  )
}

export default OnboardingPage;