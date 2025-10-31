// libraries
import { Activity, useState, useRef, useEffect } from 'react'
import { motion } from 'motion/react'
import { CircleFadingArrowUp } from 'lucide-react'

// components
import { Tabs, TabsList, TabsTrigger } from './ui/tabs'
import { Card } from './ui/card'

// mock data
import { cards } from './data'

function App() {
  const [type, setType] = useState('vanilla')
  const [hoveredIdx, setHoveredIdx] = useState(null)
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const prevCard = useRef()

  // ---- UPGRADE ----
  const handleMouseEnter = (e, idx) => {
    const card = e.currentTarget
    const bg = card.firstElementChild

    if (!prevCard.current) {
      bg.style.transition = 'none'
      bg.style.setProperty('--x', '0px')
      bg.style.setProperty('--y', '0px')
      bg.getBoundingClientRect()
      bg.style.transition = 'transform 300ms cubic-bezier(.22,.61,.36,1)'
      setHoveredIdx(idx)
      prevCard.current = card
      return
    }

    const prevRect = prevCard.current.getBoundingClientRect()
    const currentRect = card.getBoundingClientRect()

    const deltaX = prevRect.left - currentRect.left
    const deltaY = prevRect.top - currentRect.top

    bg.style.transition = 'none'
    bg.style.setProperty('--x', `${deltaX}px`)
    bg.style.setProperty('--y', `${deltaY}px`)

    bg.getBoundingClientRect()
    bg.style.transition = 'transform 300ms cubic-bezier(.22,.61,.36,1)'
    requestAnimationFrame(() => {
      bg.style.setProperty('--x', '0px')
      bg.style.setProperty('--y', '0px')
    })

    setHoveredIdx(idx)
    prevCard.current = card
  }

  const handleMouseLeave = () => {
    setHoveredIdx(null)
  }

  useEffect(() => {
    const colors = {
      vanilla: 'oklch(0.5441 0.2146 12.71)',
      motion: 'oklch(0.9461 0.1942 106.11)',
    }
    document.documentElement.style.setProperty('--primary', colors[type])
  }, [type])

  return (
    <main className='h-full bg-white antialiased dark:bg-black flex flex-col'>
      <div className='max-w-7xl w-full mx-auto border-neutral-800 relative overflow-hidden border-x px-4 md:px-8 h-[3rem]'></div>
      <div className='bg-neutral-800 h-[1px] w-full'></div>
      <div className='max-w-7xl mx-auto border-neutral-800 relative overflow-hidden border-x px-4 md:px-8 flex-1'>
        <div className='flex flex-col pt-[1.5rem] pb-[3rem]'>
          <div className='flex align-center justify-center'>
            <Tabs value={type} onValueChange={(type) => setType(type)}>
              <TabsList>
                <div className='absolute inset-0 m-auto h-full w-full rounded-lg border border-(--pattern-fg) bg-white bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] dark:bg-neutral-900 opacity-25 z-1'></div>
                <TabsTrigger value='vanilla'>Vanilla</TabsTrigger>
                <TabsTrigger value='motion'>Motion</TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
          <div className='bg-primary/20 flex items-center justify-center gap-1 text-primary rounded-full w-min px-2 py-1 pr-3 text-xs font-medium mt-8 mx-auto text-nowrap'>
            <CircleFadingArrowUp size='15' />
            New feature
          </div>
          <h2 className='text-4xl font-medium mt-2'>Animated cards</h2>
          <p className='mt-6 mx-auto max-w-xl'>
            Animated cards enhance user interfaces by smoothly transitioning
            between states, engaging users with dynamic visual feedback.
          </p>
          <div className='mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-3'>
            <Activity mode={type === 'vanilla' ? 'visible' : 'hidden'}>
              {cards.map((card, idx) => {
                return (
                  <div
                    className='relative'
                    key={card.id}
                    onMouseEnter={(e) => handleMouseEnter(e, idx)}
                    onMouseLeave={handleMouseLeave}
                  >
                    <div
                      className='absolute inset-0 z-0'
                      style={{
                        opacity:
                          hoveredIdx === idx ? 'var(--show)' : 'var(--hidden)',
                        transition:
                          'transform 300ms cubic-bezier(.22,.61,.36,1), opacity 150ms cubic-bezier(.22,.61,.36,1) 200ms',
                        transform: 'translate3d(var(--x), var(--y), 0)',
                        transformOrigin: '50% 50% 0px',
                      }}
                    >
                      <div className='absolute inset-0 z-10 m-auto h-full w-full rounded-lg border border-(--pattern-fg) bg-white bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] dark:bg-neutral-900'></div>
                    </div>
                    <Card card={card} />
                  </div>
                )
              })}
            </Activity>
            <Activity mode={type === 'motion' ? 'visible' : 'hidden'}>
              {cards.map((card, idx) => {
                return (
                  <div
                    key={card.id}
                    className='relative'
                    onMouseEnter={() => setHoveredIndex(idx)}
                  >
                    {hoveredIndex === idx && (
                      <motion.div
                        className='absolute inset-0 z-0 bg-amber-300 rounded-lg'
                        layoutId='hoverBackground'
                        initial={{ opacity: 0 }}
                        animate={{
                          opacity: 0.25,
                          transition: {
                            duration: 0.18,
                            ease: [0.22, 0.61, 0.36, 1],
                          },
                        }}
                        exit={{
                          opacity: 0,
                          transition: {
                            duration: 0.18,
                            ease: [0.22, 0.61, 0.36, 1],
                          },
                        }}
                      >
                        <div className='absolute inset-0 z-10 m-auto h-full w-full rounded-lg border border-(--pattern-fg) bg-white bg-[image:repeating-linear-gradient(315deg,_var(--pattern-fg)_0,_var(--pattern-fg)_1px,_transparent_0,_transparent_50%)] bg-[size:10px_10px] dark:bg-neutral-900'></div>
                      </motion.div>
                    )}
                    <Card card={card} />
                  </div>
                )
              })}
            </Activity>
          </div>
        </div>
      </div>
      <div className='bg-neutral-800 h-[1px] w-full'></div>
      <div className='max-w-7xl w-full mx-auto border-neutral-800 relative overflow-hidden border-x px-4 md:px-8 h-[3rem]'></div>
    </main>
  )
}

export default App
