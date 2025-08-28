"use client"

import type React from "react"
import { useEffect, useState, useRef, useCallback } from "react"
// import { Button } from "@/components/ui/button"
// import { Volume2, VolumeX } from "lucide-react"
import AudioPlayer, { RHAP_UI } from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';

const ConfettiAnimation = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const confetti: Array<{
      x: number
      y: number
      vx: number
      vy: number
      color: string
      size: number
      shape: "circle" | "square" | "triangle" | "heart" | "star"
      rotation: number
      rotationSpeed: number
    }> = []

    const colors = ["#ff6b9d", "#ffd93d", "#6bcf7f", "#4d96ff", "#9b59b6", "#ff8c42"]

    for (let i = 0; i < 100; i++) {
      confetti.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        vx: (Math.random() - 0.5) * 4,
        vy: Math.random() * 3 + 2,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 8 + 4,
        shape: ["circle", "square", "triangle", "heart", "star"][Math.floor(Math.random() * 5)] as "circle" | "square" | "triangle" | "heart" | "star",
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.2,
      })
    }

    const drawShape = (
      ctx: CanvasRenderingContext2D,
      shape: string,
      x: number,
      y: number,
      size: number,
      rotation: number,
    ) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)

      switch (shape) {
        case "circle":
          ctx.beginPath()
          ctx.arc(0, 0, size, 0, Math.PI * 2)
          ctx.fill()
          break
        case "square":
          ctx.fillRect(-size, -size, size * 2, size * 2)
          break
        case "triangle":
          ctx.beginPath()
          ctx.moveTo(0, -size)
          ctx.lineTo(-size, size)
          ctx.lineTo(size, size)
          ctx.closePath()
          ctx.fill()
          break
        case "heart":
          ctx.beginPath()
          ctx.moveTo(0, size * 0.3)
          ctx.bezierCurveTo(-size * 0.5, -size * 0.5, -size, -size * 0.1, -size * 0.5, size * 0.1)
          ctx.bezierCurveTo(-size * 0.5, size * 0.4, 0, size * 0.8, 0, size)
          ctx.bezierCurveTo(0, size * 0.8, size * 0.5, size * 0.4, size * 0.5, size * 0.1)
          ctx.bezierCurveTo(size, -size * 0.1, size * 0.5, -size * 0.5, 0, size * 0.3)
          ctx.fill()
          break
        case "star":
          ctx.beginPath()
          for (let i = 0; i < 5; i++) {
            const angle = (i * Math.PI * 2) / 5 - Math.PI / 2
            const x1 = Math.cos(angle) * size
            const y1 = Math.sin(angle) * size
            const x2 = Math.cos(angle + Math.PI / 5) * size * 0.5
            const y2 = Math.sin(angle + Math.PI / 5) * size * 0.5
            if (i === 0) ctx.moveTo(x1, y1)
            else ctx.lineTo(x1, y1)
            ctx.lineTo(x2, y2)
          }
          ctx.closePath()
          ctx.fill()
          break
      }
      ctx.restore()
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      confetti.forEach((piece) => {
        piece.x += piece.vx
        piece.y += piece.vy
        piece.rotation += piece.rotationSpeed
        piece.vy += 0.1

        if (piece.y > canvas.height + 50) {
          piece.y = -50
          piece.x = Math.random() * canvas.width
          piece.vy = Math.random() * 3 + 2
        }

        if (piece.x < -50 || piece.x > canvas.width + 50) {
          piece.x = Math.random() * canvas.width
        }

        ctx.fillStyle = piece.color
        drawShape(ctx, piece.shape, piece.x, piece.y, piece.size, piece.rotation)
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-10" />
}

export default function BirthdayPage() {
  const [scrollY, setScrollY] = useState(0)
  // const [isPlaying, setIsPlaying] = useState(true)
  const [clickEffects, setClickEffects] = useState<Array<{ id: number; x: number; y: number }>>([])
  const [cursorTrail, setCursorTrail] = useState<Array<{ x: number; y: number; id: number }>>([])
  const [idCounter, setIdCounter] = useState(0); // Start with a high number to avoid conflicts
  const [floatingElements, setFloatingElements] = useState(() => [
    { id: 1, clicked: false },
    { id: 2, clicked: false },
    { id: 3, clicked: false },
    { id: 4, clicked: false },
  ])
  const [secretUnlocked, setSecretUnlocked] = useState(false)
  const [magicMode, setMagicMode] = useState(false)
  const [hiddenMessage, setHiddenMessage] = useState("")
  const [titleClickCount, setTitleClickCount] = useState(0)
  const [showFireworks, setShowFireworks] = useState(false)
  // const [nextId, setNextId] = useState(1);

  const generateId = useCallback(() => {
    setIdCounter(prev => prev + 1);
    return idCounter + 1;
  }, [idCounter]);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const newId = generateId();
      setCursorTrail(prev => {
        // Hanya simpan 20 trail terakhir untuk performa
        const newTrail = { id: newId, x: e.clientX, y: e.clientY };
        return [...prev.slice(-19), newTrail];
      });
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [generateId])

  const handleClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const newId = generateId();
    const newEffect = { id: newId, x, y }

    setClickEffects((prev) => [...prev, newEffect])
    setTimeout(() => {
      setClickEffects((prev) => prev.filter((effect) => effect.id !== newEffect.id))
    }, 1000)
  }

  const handleFloatingClick = (id: number) => {
    setFloatingElements((prev) => prev.map((el) => (el.id === id ? { ...el, clicked: !el.clicked } : el)))
  }

  useEffect(() => {
    const style = document.createElement("style")
    style.textContent = `
      @keyframes bounce {
        0%, 20%, 53%, 80%, 100% { transform: translate3d(0,0,0); }
        40%, 43% { transform: translate3d(0,-30px,0); }
        70% { transform: translate3d(0,-15px,0); }
        90% { transform: translate3d(0,-4px,0); }
      }
      @keyframes float {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-20px); }
      }
      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
      }
      @keyframes sparkle {
        0%, 100% { opacity: 0; transform: scale(0); }
        50% { opacity: 1; transform: scale(1); }
      }
      @keyframes explode {
        0% { transform: scale(0) rotate(0deg); opacity: 1; }
        100% { transform: scale(3) rotate(360deg); opacity: 0; }
      }
      @keyframes rainbow {
        0% { background: linear-gradient(45deg, #ff6b9d, #ffd93d); }
        25% { background: linear-gradient(45deg, #ffd93d, #6bcf7f); }
        50% { background: linear-gradient(45deg, #6bcf7f, #4d96ff); }
        75% { background: linear-gradient(45deg, #4d96ff, #9b59b6); }
        100% { background: linear-gradient(45deg, #9b59b6, #ff6b9d); }
      }
      @keyframes fireworksExplode {
        0% { transform: translate(-50%, -50%) scale(0); opacity: 1; }
        50% { transform: translate(-50%, -50%) scale(1.5); opacity: 1; }
        100% { transform: translate(-50%, -50%) scale(3); opacity: 0; }
      }
      @keyframes slideDown {
        0% { transform: translateX(-50%) translateY(-100px); opacity: 0; }
        100% { transform: translateX(-50%) translateY(0); opacity: 1; }
      }
      
      .bounce { animation: bounce 2s infinite; }
      .float { animation: float 3s ease-in-out infinite; }
      .pulse { animation: pulse 2s ease-in-out infinite; }
      .sparkle { animation: sparkle 1.5s ease-in-out infinite; }
      .explode { animation: explode 1s ease-out forwards; }
      .rainbow { animation: rainbow 3s ease-in-out infinite; }
      .cursor-trail { 
        position: fixed; 
        width: 8px; 
        height: 8px; 
        background: radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(255,107,157,0.4) 100%); 
        border-radius: 50%; 
        pointer-events: none; 
        z-index: 9999;
        transition: opacity 0.3s ease-out;
      }
      .interactive-emoji:hover { transform: scale(1.2); transition: transform 0.2s ease; cursor: pointer; }
      .interactive-title:hover { transform: scale(1.02); transition: transform 0.3s ease; cursor: pointer; }
      .magic-glow { 
        box-shadow: 0 0 20px rgba(255,255,255,0.8), 0 0 40px rgba(255,107,157,0.6), 0 0 60px rgba(255,107,157,0.4);
        animation: pulse 1s ease-in-out infinite;
      }
      .fireworks {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        font-size: 4rem;
        animation: fireworksExplode 3s ease-out forwards;
        z-index: 100;
      }
      .secret-message {
        position: fixed;
        top: 20%;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(255,255,255,0.95);
        color: #9b59b6;
        padding: 20px 40px;
        border-radius: 20px;
        font-size: 1.5rem;
        font-weight: bold;
        z-index: 100;
        animation: slideDown 0.5s ease-out;
        box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      }
    `
    document.head.appendChild(style)
    return () => {
      document.head.removeChild(style)
      // No return value here
    }
  }, [])

  useEffect(() => {
    const allClicked = floatingElements.every((el) => el.clicked)
    if (allClicked && !secretUnlocked) {
      setSecretUnlocked(true)
      setHiddenMessage("🎊 You found the secret! You're absolutely amazing! 🎊")
      setTimeout(() => {
        setShowFireworks(true)
        setTimeout(() => setShowFireworks(false), 3000)
      }, 1000)
    }
  }, [floatingElements, secretUnlocked])

  const handleTitleClick = () => {
    const newCount = titleClickCount + 1
    setTitleClickCount(newCount)

    if (newCount === 5) {
      setMagicMode(true)
      setHiddenMessage("✨ MAGIC MODE ACTIVATED! ✨")
      setTimeout(() => setHiddenMessage(""), 3000)
    } else if (newCount === 10) {
      setHiddenMessage("🌟 You're persistent! Here's a special wish just for you! 🌟")
      setTimeout(() => setHiddenMessage(""), 4000)
    }
  }

  return (
    <div
      className={`min-h-screen bg-gradient-to-br from-pink-300 via-purple-300 to-indigo-400 relative overflow-hidden ${magicMode ? "magic-glow" : ""}`}
      onClick={handleClick}
    >
      {hiddenMessage && <div className="secret-message">{hiddenMessage}</div>}

      {showFireworks && <div className="fireworks">🎆🎇✨🎆🎇</div>}

      {cursorTrail.map((trail, index) => (
        <div
          key={`cursor-${trail.id+index}`} // Pastikan key unik
          className="cursor-trail"
          style={{
            left: trail.x - 4,
            top: trail.y - 4,
            opacity: ((index + 1) / cursorTrail.length) * 0.7,
            transform: `scale(${(index + 1) / cursorTrail.length})`,
          }}
        />
      ))}

      <div
        className={`fixed top-20 left-10 w-8 h-8 rounded-full float opacity-70 z-5 cursor-pointer transition-all duration-300 ${floatingElements[0].clicked ? "rainbow" : "bg-yellow-400"
          }`}
        onClick={(e) => {
          e.stopPropagation()
          handleFloatingClick(1)
        }}
      ></div>
      <div
        className={`fixed top-40 right-20 w-6 h-6 rounded-full float opacity-60 z-5 cursor-pointer transition-all duration-300 ${floatingElements[1].clicked ? "rainbow" : "bg-pink-400"
          }`}
        style={{ animationDelay: "1s" }}
        onClick={(e) => {
          e.stopPropagation()
          handleFloatingClick(2)
        }}
      ></div>
      <div
        className={`fixed bottom-32 left-20 w-10 h-10 rounded-full float opacity-50 z-5 cursor-pointer transition-all duration-300 ${floatingElements[2].clicked ? "rainbow" : "bg-purple-400"
          }`}
        style={{ animationDelay: "2s" }}
        onClick={(e) => {
          e.stopPropagation()
          handleFloatingClick(3)
        }}
      ></div>
      <div
        className={`fixed bottom-20 right-10 w-7 h-7 rounded-full float opacity-65 z-5 cursor-pointer transition-all duration-300 ${floatingElements[3].clicked ? "rainbow" : "bg-blue-400"
          }`}
        style={{ animationDelay: "0.5s" }}
        onClick={(e) => {
          e.stopPropagation()
          handleFloatingClick(4)
        }}
      ></div>

      {clickEffects.map((effect) => (
        <div
          key={`click-${effect.id}`} // Pastikan key unik
          className="fixed pointer-events-none z-50"
          style={{ left: effect.x - 20, top: effect.y - 20 }}
        >
          <div className="w-10 h-10 bg-gradient-to-r from-pink-400 to-purple-400 rounded-full explode"></div>
        </div>
      ))}

      <ConfettiAnimation />

      <div className="relative">
        <div className="h-screen flex items-center justify-center overflow-hidden">
          <div
            className="absolute inset-0 bg-gradient-to-br from-pink-400/30 via-purple-400/30 to-indigo-400/30"
            style={{ transform: `translateY(${scrollY * 0.5}px)` }}
          ></div>

          <div className="text-center px-4 z-20 relative max-w-4xl mx-auto">
            <h1
              className={`text-6xl md:text-8xl font-bold text-white mb-8 bounce text-shadow-lg interactive-title ${magicMode ? "rainbow" : ""}`}
              onClick={handleTitleClick}
            >
              🎉 Happy Birthday! Cordellia Ivana A.K.A Saurus🎂
            </h1>
            <p className="text-2xl md:text-3xl text-white/90 mb-12 pulse">
              Wishing you a day filled with happiness and a year filled with joy! ✨
            </p>

            {!secretUnlocked && floatingElements.filter((el) => el.clicked).length > 0 && (
              <p className="text-lg text-white/70 mb-4 sparkle">
                🔍 Keep exploring... something magical awaits! ({floatingElements.filter((el) => el.clicked).length}/4)
              </p>
            )}

            <div className="flex flex-col gap-4 justify-center items-center mb-8">
              <AudioPlayer
                autoPlay={true}
                src="/NCT DREAM 엔시티 드림 'Candy' MV - SMTOWN.mp3" // Pastikan path ini benar
                customAdditionalControls={[]}
                customProgressBarSection={[RHAP_UI.PROGRESS_BAR]}
                showJumpControls={false}
                showFilledProgress={true}
                // onPlay={() => setIsPlaying(true)}
                // onPause={() => setIsPlaying(false)}
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '50px',
                  padding: '10px',
                  width: '300px',
                }}
                // Menyembunyikan waktu dengan CSS
                className="hide-time-display"
              />
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-4xl md:text-6xl font-bold text-center text-white mb-16">Birthday Wishes</h2>

            <div className="text-center space-y-6">
              <div className="text-6xl mb-4 interactive-emoji">🎈</div>
              <h3 className="text-2xl font-bold text-white mb-4">May this special day bring you endless joy!</h3>
              <p className="text-lg text-white/90 leading-relaxed">
                Another year of wonderful memories, amazing adventures, and beautiful moments awaits you. May your
                birthday be filled with laughter, love, and all your favorite things. Here&apos;s to celebrating you and all
                the incredible things you bring to this world! 🌟
              </p>
              <div className="flex justify-center space-x-4 text-4xl mt-8">
                <span className="sparkle interactive-emoji">🎂</span>
                <span className="sparkle interactive-emoji" style={{ animationDelay: "0.5s" }}>
                  🎁
                </span>
                <span className="sparkle interactive-emoji" style={{ animationDelay: "1s" }}>
                  🎊
                </span>
                <span className="sparkle interactive-emoji" style={{ animationDelay: "1.5s" }}>
                  🎈
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="py-8 text-center">
          <div className="max-w-2xl mx-auto px-4">
            <p className="text-xl text-white/80 mb-4">Made with by your best friend Aansaurus</p>
            <div className="text-4xl">
              <span className="interactive-emoji">🌈</span>
              <span className="interactive-emoji">✨</span>
              <span className="interactive-emoji">🦄</span>
              <span className="interactive-emoji">✨</span>
              <span className="interactive-emoji">🌈</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
