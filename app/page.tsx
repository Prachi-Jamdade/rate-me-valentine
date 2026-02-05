"use client"

import { useEffect, useState } from "react"
import { track } from "@vercel/analytics"

export default function Page() {
  
  const [screen, setScreen] = useState<
  "intro" | "question" | "result" | "official"
>("intro")
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  // const [musicStarted, setMusicStarted] = useState(false)

  const questions = [
    {
      question: "How’s my texting game?",
      options: [
        { emoji: "🔥", label: "I wait for your replies", value: 5 },
        { emoji: "😊", label: "Consistent and reassuring", value: 4 },
        { emoji: "👍", label: "Pretty decent overall", value: 3 },
        { emoji: "😅", label: "A little unpredictable", value: 2 },
        { emoji: "👻", label: "Kind of mysterious", value: 1 },
      ],
    },
    {
      question: "When I open up to you, it feels…",
      options: [
        { emoji: "💖", label: "Comforting and safe", value: 5 },
        { emoji: "💭", label: "Genuine and honest", value: 4 },
        { emoji: "🙂", label: "Nice, but subtle", value: 3 },
        { emoji: "😐", label: "A bit uncertain", value: 2 },
        { emoji: "🫣", label: "Unexpected", value: 1 },
      ],
    },
    {
      question: "My little quirks are…",
      options: [
        { emoji: "😍", label: "My favorite part", value: 5 },
        { emoji: "🥰", label: "Endearing", value: 4 },
        { emoji: "🙂", label: "Kind of cute", value: 3 },
        { emoji: "🤔", label: "Noticeable", value: 2 },
        { emoji: "😬", label: "A lot sometimes", value: 1 },
      ],
    },
    {
      question: "Spending time with me feels like…",
      options: [
        { emoji: "✨", label: "Something I look forward to", value: 5 },
        { emoji: "😊", label: "Easy and comfortable", value: 4 },
        { emoji: "👍", label: "Nice when it happens", value: 3 },
        { emoji: "😶", label: "Depends on the day", value: 2 },
        { emoji: "📱", label: "More casual than intentional", value: 1 },
      ],
    },
    {
      question: "When you think about me, you feel…",
      options: [
        { emoji: "💫", label: "A little excited", value: 5 },
        { emoji: "💗", label: "Warm and curious", value: 4 },
        { emoji: "🙂", label: "Comfortable", value: 3 },
        { emoji: "😐", label: "Neutral", value: 2 },
        { emoji: "🤷", label: "Unsure", value: 1 },
      ],
    },
  ]


  useEffect(() => {
    createFloatingHearts()
  }, [])

  // useEffect(() => {
  //   const audio = document.getElementById("bg-audio") as HTMLAudioElement
  //   if (!audio) return

  //   const handleVisibilityChange = () => {
  //     if (document.hidden) {
  //       audio.pause()
  //     } else if (musicStarted) {
  //       audio.play().catch(() => {})
  //     }
  //   }

  //   const handleUnload = () => {
  //     audio.pause()
  //     audio.currentTime = 0
  //   }

  //   document.addEventListener("visibilitychange", handleVisibilityChange)
  //   window.addEventListener("beforeunload", handleUnload)

  //   return () => {
  //     document.removeEventListener("visibilitychange", handleVisibilityChange)
  //     window.removeEventListener("beforeunload", handleUnload)
  //   }
  // }, [musicStarted])


  function createFloatingHearts() {
    const heartBg = document.getElementById("heartBg")
    if (!heartBg) return

    const hearts = ["💕", "💖", "💗", "💓", "💝", "💘"]

    for (let i = 0; i < 15; i++) {
      const heart = document.createElement("div")
      heart.className = "floating-heart"
      heart.textContent = hearts[Math.floor(Math.random() * hearts.length)]
      heart.style.left = Math.random() * 100 + "%"
      heart.style.animationDelay = Math.random() * 15 + "s"
      heart.style.animationDuration = Math.random() * 10 + 10 + "s"
      heart.style.fontSize = Math.random() * 20 + 36 + "px"
      heartBg.appendChild(heart)
    }
  }

  function selectOption(value: number) {
    const next = [...answers]
    next[currentQuestion] = value
    setAnswers(next)
  }

  function nextQuestion() {
    if (currentQuestion + 1 < questions.length) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      track("quiz_completed")
      setScreen("result")
    }
  }

  const progress = ((currentQuestion + 1) / questions.length) * 100

  const totalScore = answers.reduce((a, b) => a + b, 0)
  const percentage = Math.round((totalScore / (questions.length * 5)) * 100)

  return (
    <>
      {/* <audio
        id="bg-audio"
        src="/golden-brown.mp3"
        loop
        preload="auto"
      /> */}

      <div className="heart-bg" id="heartBg" />

      <div className="container">
        <span className="decoration top-left">💕</span>
        <span className="decoration bottom-right">💖</span>

        {/* Intro */}
        {screen === "intro" && (
          <div className="screen active intro-screen">
            
            <div className="logo">💘</div>
            <h1 className="subtitle">Rate Me Before You Date Me</h1>
            <p className="intro-text">
              Before you say yes to that Valentine's date, let's see how well you
              really know what you want. Answer honestly… your heart might
              already know the answer! 💕
            </p>
            <button className="btn" 
              onClick={() => {
                // const audio = document.getElementById("bg-audio") as HTMLAudioElement

                // if (audio && !musicStarted) {
                //   audio.volume = 0.4 
                //   audio.play().catch(() => {})
                //   setMusicStarted(true)
                // }
                track("quiz_started")
                setScreen("question")
              }}
            >
              <span>Let's Find Out ✨</span>
            </button>
          </div>
        )}

        {/* Question */}
        {screen === "question" && (
          <div className="screen active question-screen">
            <div className="header">
              <div className="progress-bar">
                <div
                  className="progress-fill"
                  style={{ width: `${progress}%` }}
                />
              </div>
              <div className="question-number">
                Question {currentQuestion + 1} of {questions.length}
              </div>
              <div className="question-text">
                {questions[currentQuestion].question}
              </div>
            </div>

            <div className="rating-options">
              {questions[currentQuestion].options.map((opt, i) => (
                <div
                  key={i}
                  className={`rating-option ${
                    answers[currentQuestion] === opt.value ? "selected" : ""
                  }`}
                  onClick={() => selectOption(opt.value)}
                >
                  <span className="rating-emoji">{opt.emoji}</span>
                  <span className="rating-label">{opt.label}</span>
                </div>
              ))}
            </div>

            <button
              className={`btn next-btn ${
                answers[currentQuestion] ? "enabled" : ""
              }`}
              onClick={nextQuestion}
            >
              <span>Continue 💖</span>
            </button>
          </div>
        )}

        {/* Result */}
        {screen === "result" && (
          <div className="screen active result-screen">
            <div className="result-icon">💝</div>
            <h2 className="result-title">{percentage}% Match</h2>
            <p className="result-message">
              Your answers say a lot. Maybe more than you expected 💕
            </p>
            <p className="cta-text">So… Valentine? 💘</p>
            <button className="btn" 
              onClick={() => {
                  track("make_it_official_clicked")
                  setScreen("official");
                  }
                }
              >
              <span>Make It Official 💌</span>
              
            </button>
            <button className="btn restart-btn" onClick={() => location.reload()}>
              <span>Take Again ↺</span>
            </button>
          </div>
        )}

        {/* Official */}
        {screen === "official" && (
          <div className="screen active result-screen">
            <div className="result-icon">💖</div>

            <h2 className="result-title">
              Okay. This is me asking. 💌
            </h2>

            <p className="result-message">
              I don’t know how to make this less awkward,
              so I’ll just say it honestly.
              <br /><br />
              I like you. And I’d really love
              to be your Valentine.
            </p>

            <div className="score-display">
              <div className="score-label">Your move</div>
              <div className="score-stars">💗 💗 💗</div>
              <div className="score-message">
                "Hey 💌 I completed what you sent me. Let’s talk?"
              </div>
            </div>

            <p className="cta-text">
              So… what do you say?
            </p>

            <button
              className="btn"
              onClick={() => {
                track("response_copied")
                navigator.clipboard.writeText(
                  "Hey 💌 I completed what you sent me. Let’s talk?"
                )
              }}
            >
              <span>Copy this & send 💬</span>
            </button>

            <button
              className="btn restart-btn"
              onClick={() => setScreen("intro")}
            >
              <span>Start Over ↺</span>
            </button>
          </div>
        )}

      </div>
    </>
  )
}
