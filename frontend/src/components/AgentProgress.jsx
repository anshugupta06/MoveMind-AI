import React, { useState, useEffect } from 'react'
import { Home, Bus, IndianRupee, Hospital, Package, CheckCircle2, Loader2, Clock, TrendingUp } from 'lucide-react'

const AGENTS = [
  {
    id: 'housing',
    name: 'Housing Agent',
    icon: Home,
    color: 'blue',
    description: 'Finding optimal localities based on your preferences',
    tasks: [
      'Analyzing neighborhoods in destination city',
      'Filtering by BHK and budget requirements',
      'Checking proximity to workplace',
      'Evaluating safety and lifestyle fit'
    ]
  },
  {
    id: 'commute',
    name: 'Commute Agent',
    icon: Bus,
    color: 'green',
    description: 'Calculating routes and travel times',
    tasks: [
      'Mapping transport options to workplace',
      'Calculating commute times for each locality',
      'Analyzing traffic patterns',
      'Recommending optimal routes'
    ]
  },
  {
    id: 'budget',
    name: 'Budget Agent',
    icon: IndianRupee,
    color: 'yellow',
    description: 'Ensuring financial feasibility',
    tasks: [
      'Validating rent against budget',
      'Estimating monthly expenses',
      'Calculating cost of living',
      'Checking financial constraints'
    ]
  },
  {
    id: 'services',
    name: 'Services Agent',
    icon: Hospital,
    color: 'purple',
    description: 'Mapping essential facilities',
    tasks: [
      'Locating hospitals and pharmacies',
      'Finding schools and parks',
      'Mapping supermarkets and banks',
      'Checking facility availability in radius'
    ]
  },
  {
    id: 'moving',
    name: 'Moving Agent',
    icon: Package,
    color: 'orange',
    description: 'Building relocation checklist',
    tasks: [
      'Creating timeline based on move date',
      'Generating packing checklist',
      'Planning logistics and transport',
      'Preparing move-in essentials'
    ]
  }
]

const colorClasses = {
  blue: {
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-700',
    icon: 'text-blue-600',
    progress: 'bg-blue-600',
    glow: 'shadow-blue-100'
  },
  green: {
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-700',
    icon: 'text-green-600',
    progress: 'bg-green-600',
    glow: 'shadow-green-100'
  },
  yellow: {
    bg: 'bg-yellow-50',
    border: 'border-yellow-200',
    text: 'text-yellow-700',
    icon: 'text-yellow-600',
    progress: 'bg-yellow-600',
    glow: 'shadow-yellow-100'
  },
  purple: {
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-700',
    icon: 'text-purple-600',
    progress: 'bg-purple-600',
    glow: 'shadow-purple-100'
  },
  orange: {
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-700',
    icon: 'text-orange-600',
    progress: 'bg-orange-600',
    glow: 'shadow-orange-100'
  }
}

export default function AgentProgress({ onComplete, userPreferences }) {
  const [activeAgent, setActiveAgent] = useState(0)
  const [completedAgents, setCompletedAgents] = useState([])
  const [currentTask, setCurrentTask] = useState(0)
  const [elapsed, setElapsed] = useState(0)
  const [synthesizing, setSynthesizing] = useState(false)

  useEffect(() => {
    // Timer for elapsed time
    const timer = setInterval(() => setElapsed(e => e + 1), 1000)
    return () => clearInterval(timer)
  }, [])

  useEffect(() => {
    if (completedAgents.length === 5 && !synthesizing) {
      setSynthesizing(true)
      setTimeout(() => {
        if (onComplete) onComplete()
      }, 3000)
      return
    }

    if (completedAgents.length === 5) return

    // Simulate agent task progression
    const taskTimer = setInterval(() => {
      setCurrentTask(t => {
        const agent = AGENTS[activeAgent]
        if (t >= agent.tasks.length - 1) {
          // Agent complete, move to next
          setCompletedAgents(prev => [...prev, activeAgent])
          setActiveAgent(a => a + 1)
          return 0
        }
        return t + 1
      })
    }, 2500) // 2.5s per task

    return () => clearInterval(taskTimer)
  }, [activeAgent, currentTask, completedAgents, synthesizing, onComplete])

  const progress = ((completedAgents.length + (currentTask / AGENTS[activeAgent]?.tasks.length || 0)) / 5) * 100

  const mins = Math.floor(elapsed / 60)
  const secs = elapsed % 60

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-700 text-sm font-medium px-4 py-2 rounded-full mb-4 border border-blue-200">
          <TrendingUp size={16} className="animate-pulse" />
          Multi-Agent AI System Active
        </div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          {synthesizing ? '🧠 Synthesizing Your Plan...' : '🤖 AI Agents Working'}
        </h1>
        <p className="text-gray-500">
          {synthesizing
            ? 'Combining insights from all 5 agents into your personalized plan'
            : `${completedAgents.length}/5 agents complete · ${mins}m ${secs}s elapsed`}
        </p>
      </div>

      {/* Progress Bar */}
      <div className="mb-8">
        <div className="h-3 bg-gray-100 rounded-full overflow-hidden shadow-inner">
          <div
            className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-indigo-600 rounded-full transition-all duration-500 ease-out relative"
            style={{ width: `${progress}%` }}
          >
            <div className="absolute inset-0 bg-white/30 animate-pulse" />
          </div>
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>Processing agents...</span>
          <span className="font-semibold">{Math.round(progress)}%</span>
        </div>
      </div>

      {/* User Context Card */}
      {userPreferences && (
        <div className="card border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 mb-6">
          <h3 className="font-semibold text-blue-900 mb-3 flex items-center gap-2">
            <span>📋</span> Your Requirements
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
            <div>
              <p className="text-blue-600 font-medium">Route</p>
              <p className="text-blue-900 font-semibold">{userPreferences.current_city} → {userPreferences.destination_city}</p>
            </div>
            <div>
              <p className="text-blue-600 font-medium">Budget</p>
              <p className="text-blue-900 font-semibold">₹{userPreferences.total_monthly_budget?.toLocaleString()}/mo</p>
            </div>
            <div>
              <p className="text-blue-600 font-medium">Housing</p>
              <p className="text-blue-900 font-semibold">{userPreferences.bhk_preference} · {userPreferences.furnished_preference}</p>
            </div>
            <div>
              <p className="text-blue-600 font-medium">Commute</p>
              <p className="text-blue-900 font-semibold">≤ {userPreferences.max_commute_minutes || 35} min</p>
            </div>
          </div>
          {userPreferences.lifestyle_preferences?.length > 0 && (
            <div className="mt-3 pt-3 border-t border-blue-200">
              <p className="text-blue-600 font-medium text-sm mb-2">Lifestyle Preferences</p>
              <div className="flex flex-wrap gap-1.5">
                {userPreferences.lifestyle_preferences.map(pref => (
                  <span key={pref} className="bg-white text-blue-700 text-xs px-2 py-1 rounded-full border border-blue-200">
                    {pref}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Agent Cards */}
      <div className="space-y-4">
        {AGENTS.map((agent, idx) => {
          const Icon = agent.icon
          const colors = colorClasses[agent.color]
          const isActive = idx === activeAgent && !synthesizing
          const isComplete = completedAgents.includes(idx)
          const isPending = idx > activeAgent

          return (
            <div
              key={agent.id}
              className={`card border-2 transition-all duration-500 ${
                isActive
                  ? `${colors.border} ${colors.bg} ${colors.glow} shadow-lg scale-[1.02]`
                  : isComplete
                  ? 'border-green-200 bg-green-50'
                  : 'border-gray-200 bg-white opacity-60'
              }`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-all ${
                    isComplete
                      ? 'bg-green-500 text-white'
                      : isActive
                      ? `${colors.bg} ${colors.icon} ring-4 ring-${agent.color}-100`
                      : 'bg-gray-100 text-gray-400'
                  }`}
                >
                  {isComplete ? (
                    <CheckCircle2 size={24} />
                  ) : isActive ? (
                    <Icon size={24} className="animate-pulse" />
                  ) : (
                    <Icon size={24} />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-2">
                    <div>
                      <h3
                        className={`font-bold text-lg ${
                          isComplete ? 'text-green-700' : isActive ? colors.text : 'text-gray-500'
                        }`}
                      >
                        {agent.name}
                      </h3>
                      <p className="text-sm text-gray-600">{agent.description}</p>
                    </div>
                    {isComplete && (
                      <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-semibold shrink-0">
                        ✓ Complete
                      </span>
                    )}
                    {isActive && (
                      <Loader2 size={20} className={`${colors.icon} animate-spin shrink-0`} />
                    )}
                    {isPending && (
                      <Clock size={20} className="text-gray-400 shrink-0" />
                    )}
                  </div>

                  {/* Tasks */}
                  {(isActive || isComplete) && (
                    <div className="space-y-1.5 mt-3">
                      {agent.tasks.map((task, taskIdx) => {
                        const taskComplete = isComplete || (isActive && taskIdx < currentTask)
                        const taskActive = isActive && taskIdx === currentTask

                        return (
                          <div
                            key={taskIdx}
                            className={`flex items-center gap-2 text-sm transition-all ${
                              taskComplete
                                ? 'text-green-600'
                                : taskActive
                                ? colors.text
                                : 'text-gray-400'
                            }`}
                          >
                            {taskComplete ? (
                              <CheckCircle2 size={14} className="shrink-0" />
                            ) : taskActive ? (
                              <Loader2 size={14} className="animate-spin shrink-0" />
                            ) : (
                              <div className="w-3.5 h-3.5 rounded-full border-2 border-gray-300 shrink-0" />
                            )}
                            <span className={taskActive ? 'font-medium' : ''}>{task}</span>
                          </div>
                        )
                      })}
                    </div>
                  )}
                </div>
              </div>

              {/* Progress bar for active agent */}
              {isActive && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${colors.progress} rounded-full transition-all duration-500`}
                      style={{ width: `${((currentTask + 1) / agent.tasks.length) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Synthesizing State */}
      {synthesizing && (
        <div className="card border-indigo-200 bg-gradient-to-br from-indigo-50 to-purple-50 mt-6 text-center py-8">
          <div className="w-16 h-16 bg-indigo-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Loader2 size={32} className="text-indigo-600 animate-spin" />
          </div>
          <h3 className="text-xl font-bold text-indigo-900 mb-2">Synthesizing Results</h3>
          <p className="text-indigo-600">
            Combining housing, commute, budget, services, and moving insights...
          </p>
        </div>
      )}

      {/* Info Footer */}
      <div className="card border-blue-100 bg-blue-50 mt-6">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 bg-blue-200 rounded-full flex items-center justify-center shrink-0">
            <span className="text-blue-700 font-bold text-sm">ℹ</span>
          </div>
          <div className="text-sm text-blue-800">
            <p className="font-semibold mb-1">How This Works</p>
            <p className="text-blue-600">
              Each specialized AI agent analyzes your requirements independently, retrieves relevant data
              from our ChromaDB knowledge base, and generates recommendations. The system then synthesizes
              all outputs into one comprehensive, personalized relocation plan.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
