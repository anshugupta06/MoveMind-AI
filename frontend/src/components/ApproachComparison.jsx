import React from 'react'
import { CheckCircle2, XCircle, MinusCircle, AlertTriangle } from 'lucide-react'

const APPROACHES = [
  {
    id: 'single_llm',
    name: 'Single LLM',
    shortName: 'Single LLM',
    color: '#f97316',
    description: 'Traditional monolithic approach using one large language model',
    architecture: [
      { component: 'Single LLM', description: 'One unified model handles all tasks' },
      { component: 'No Specialization', description: 'Generic knowledge across domains' },
      { component: 'No RAG', description: 'Relies only on training data' },
      { component: 'No Dynamic Planning', description: 'Single-pass generation' }
    ],
    strengths: [
      'Simple architecture',
      'Fast initial setup',
      'Lower computational overhead'
    ],
    weaknesses: [
      'Limited domain expertise',
      'No real-time data retrieval',
      'Cannot adapt to constraint changes',
      'Generic recommendations',
      'Poor multi-step reasoning'
    ],
    metrics: {
      planning_quality: 'Low - Generic advice without personalization',
      coordination: 'N/A - No multi-agent coordination needed',
      adaptation: 'Very Low - Cannot handle dynamic changes',
      resource_management: 'Low - No budget/constraint optimization',
      constraint_satisfaction: 'Low - Often violates user constraints'
    }
  },
  {
    id: 'multi_agent',
    name: 'Multi-Agent',
    shortName: 'Multi-Agent',
    color: '#8b5cf6',
    description: 'Multiple specialized agents without knowledge base integration',
    architecture: [
      { component: 'Housing Agent', description: 'Finds localities and housing options' },
      { component: 'Commute Agent', description: 'Calculates travel routes and times' },
      { component: 'Budget Agent', description: 'Validates financial feasibility' },
      { component: 'Services Agent', description: 'Maps essential facilities' },
      { component: 'Moving Agent', description: 'Creates relocation checklist' }
    ],
    strengths: [
      'Specialized expertise per domain',
      'Parallel processing capability',
      'Better coordination between tasks',
      'Modular and extensible'
    ],
    weaknesses: [
      'No real-world data grounding',
      'Relies on parametric knowledge only',
      'Cannot adapt to changing constraints',
      'May generate inconsistent recommendations'
    ],
    metrics: {
      planning_quality: 'Medium - Specialized but not data-grounded',
      coordination: 'Good - Agents work together via LangGraph',
      adaptation: 'Low - Static execution, no replanning',
      resource_management: 'Medium - Budget agent validates constraints',
      constraint_satisfaction: 'Medium - Better than single LLM but not adaptive'
    }
  },
  {
    id: 'multi_agent_rag_replan',
    name: 'Multi-Agent + RAG + Dynamic Replanning',
    shortName: 'MoveMind AI (Full System)',
    color: '#3b82f6',
    description: 'Complete system with specialized agents, knowledge retrieval, and adaptive replanning',
    architecture: [
      { component: 'Housing Agent + RAG', description: 'Real locality data from ChromaDB' },
      { component: 'Commute Agent + RAG', description: 'Live transport and route information' },
      { component: 'Budget Agent + RAG', description: 'Current cost of living data' },
      { component: 'Services Agent + RAG', description: 'Actual facility locations and ratings' },
      { component: 'Moving Agent + RAG', description: 'Practical checklists and timelines' },
      { component: 'Dynamic Replanning', description: 'Adapts when constraints change' },
      { component: 'LangGraph State', description: 'Preserves context across replanning' }
    ],
    strengths: [
      'Real-world data grounding via ChromaDB',
      'Specialized domain expertise',
      'Dynamic constraint adaptation',
      'Preserves agent outputs during replan',
      'Personalized recommendations',
      'Multi-step reasoning with feedback'
    ],
    weaknesses: [
      'More complex architecture',
      'Higher computational requirements',
      'Needs quality knowledge base'
    ],
    metrics: {
      planning_quality: 'High - Data-grounded personalized plans',
      coordination: 'Excellent - LangGraph orchestrates agents seamlessly',
      adaptation: 'High - Dynamic replanning with selective re-execution',
      resource_management: 'High - Real-time budget validation',
      constraint_satisfaction: 'Very High - Adapts to meet all constraints'
    }
  }
]

const FeatureComparisonTable = () => {
  const features = [
    {
      name: 'Specialized Agents',
      single_llm: false,
      multi_agent: true,
      full_system: true
    },
    {
      name: 'Real-time Data Retrieval (RAG)',
      single_llm: false,
      multi_agent: false,
      full_system: true
    },
    {
      name: 'Dynamic Constraint Adaptation',
      single_llm: false,
      multi_agent: false,
      full_system: true
    },
    {
      name: 'Multi-Agent Coordination',
      single_llm: false,
      multi_agent: true,
      full_system: true
    },
    {
      name: 'Selective Replanning',
      single_llm: false,
      multi_agent: false,
      full_system: true
    },
    {
      name: 'State Preservation',
      single_llm: false,
      multi_agent: false,
      full_system: true
    },
    {
      name: 'Knowledge Base Grounding',
      single_llm: false,
      multi_agent: false,
      full_system: true
    },
    {
      name: 'Personalized Recommendations',
      single_llm: 'partial',
      multi_agent: 'partial',
      full_system: true
    },
    {
      name: 'Budget Optimization',
      single_llm: false,
      multi_agent: 'partial',
      full_system: true
    },
    {
      name: 'Real Locality Data',
      single_llm: false,
      multi_agent: false,
      full_system: true
    }
  ]

  const renderIcon = (value) => {
    if (value === true) return <CheckCircle2 size={20} className="text-green-600" />
    if (value === false) return <XCircle size={20} className="text-red-400" />
    if (value === 'partial') return <MinusCircle size={20} className="text-yellow-500" />
    return <AlertTriangle size={20} className="text-gray-300" />
  }

  return (
    <div className="card overflow-x-auto">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Feature Comparison Matrix</h2>
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="text-left p-3 font-semibold text-gray-700 w-1/3">Feature</th>
            <th className="p-3 text-center font-semibold" style={{ color: APPROACHES[0].color }}>
              Single LLM
            </th>
            <th className="p-3 text-center font-semibold" style={{ color: APPROACHES[1].color }}>
              Multi-Agent
            </th>
            <th className="p-3 text-center font-semibold" style={{ color: APPROACHES[2].color }}>
              Full System ★
            </th>
          </tr>
        </thead>
        <tbody>
          {features.map((feature, idx) => (
            <tr key={idx} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
              <td className="p-3 font-medium text-gray-700">{feature.name}</td>
              <td className="p-3 text-center">{renderIcon(feature.single_llm)}</td>
              <td className="p-3 text-center">{renderIcon(feature.multi_agent)}</td>
              <td className="p-3 text-center">{renderIcon(feature.full_system)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="mt-4 flex items-center gap-6 text-xs text-gray-500">
        <div className="flex items-center gap-1.5">
          <CheckCircle2 size={14} className="text-green-600" />
          <span>Fully Supported</span>
        </div>
        <div className="flex items-center gap-1.5">
          <MinusCircle size={14} className="text-yellow-500" />
          <span>Partially Supported</span>
        </div>
        <div className="flex items-center gap-1.5">
          <XCircle size={14} className="text-red-400" />
          <span>Not Supported</span>
        </div>
      </div>
    </div>
  )
}

const ApproachCard = ({ approach, rank }) => {
  return (
    <div
      className="card border-2 hover:shadow-lg transition-all"
      style={{ borderColor: approach.color }}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <h3 className="text-xl font-bold" style={{ color: approach.color }}>
              {approach.name}
            </h3>
            {rank && (
              <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full font-semibold">
                Rank #{rank}
              </span>
            )}
          </div>
          <p className="text-sm text-gray-600">{approach.description}</p>
        </div>
      </div>

      <div className="space-y-4">
        {/* Architecture */}
        <div>
          <h4 className="font-semibold text-gray-700 text-sm mb-2">Architecture Components</h4>
          <div className="space-y-1">
            {approach.architecture.map((comp, idx) => (
              <div key={idx} className="flex items-start gap-2 text-sm">
                <div
                  className="w-1.5 h-1.5 rounded-full mt-1.5 shrink-0"
                  style={{ backgroundColor: approach.color }}
                />
                <div>
                  <span className="font-medium text-gray-700">{comp.component}</span>
                  <span className="text-gray-500"> — {comp.description}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Strengths */}
        <div>
          <h4 className="font-semibold text-gray-700 text-sm mb-2">✓ Strengths</h4>
          <ul className="space-y-1">
            {approach.strengths.map((strength, idx) => (
              <li key={idx} className="text-sm text-green-700 flex items-start gap-2">
                <CheckCircle2 size={14} className="mt-0.5 shrink-0" />
                <span>{strength}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div>
          <h4 className="font-semibold text-gray-700 text-sm mb-2">✗ Limitations</h4>
          <ul className="space-y-1">
            {approach.weaknesses.map((weakness, idx) => (
              <li key={idx} className="text-sm text-red-600 flex items-start gap-2">
                <XCircle size={14} className="mt-0.5 shrink-0" />
                <span>{weakness}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* REALM-Bench Metrics */}
        <div className="border-t pt-4">
          <h4 className="font-semibold text-gray-700 text-sm mb-3">REALM-Bench Evaluation</h4>
          <div className="space-y-2 text-xs">
            {Object.entries(approach.metrics).map(([key, value]) => (
              <div key={key}>
                <div className="flex justify-between mb-1">
                  <span className="text-gray-600 capitalize">
                    {key.replace(/_/g, ' ')}
                  </span>
                  <span className="font-semibold text-gray-700">{value.split(' - ')[0]}</span>
                </div>
                <p className="text-gray-500 text-xs">{value.split(' - ')[1]}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function ApproachComparison() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-3">Three Approaches to AI Relocation Planning</h1>
        <p className="text-gray-600 max-w-3xl mx-auto">
          A comprehensive comparison of Single LLM, Multi-Agent, and our complete MoveMind AI system
          with RAG and Dynamic Replanning capabilities.
        </p>
      </div>

      {/* Feature Comparison Table */}
      <FeatureComparisonTable />

      {/* Approach Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {APPROACHES.map((approach, idx) => (
          <ApproachCard key={approach.id} approach={approach} rank={idx + 1} />
        ))}
      </div>

      {/* Key Differences Summary */}
      <div className="card bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
        <h2 className="text-xl font-bold text-blue-900 mb-4">🎯 Key Differentiators</h2>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div>
            <div className="font-semibold text-blue-800 mb-2">📊 RAG (Retrieval Augmented Generation)</div>
            <p className="text-blue-700">
              MoveMind AI retrieves real-time data from ChromaDB including actual localities, 
              transport routes, facility locations, and cost of living — not just parametric knowledge.
            </p>
          </div>
          <div>
            <div className="font-semibold text-blue-800 mb-2">🔄 Dynamic Replanning</div>
            <p className="text-blue-700">
              When user constraints change (e.g., budget adjustment), only affected agents re-execute.
              Unaffected outputs are preserved using LangGraph state management.
            </p>
          </div>
          <div>
            <div className="font-semibold text-blue-800 mb-2">🤖 Multi-Agent Specialization</div>
            <p className="text-blue-700">
              Five specialized agents (Housing, Commute, Budget, Services, Moving) coordinate via 
              LangGraph to provide comprehensive, expert-level recommendations.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
