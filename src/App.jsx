import { useMemo, useState } from 'react'
import FieldInput from './components/FieldInput'
import SimulatorControl from './components/SimulatorControl'
import StatCard from './components/StatCard'
import StatusPill from './components/StatusPill'
import {
  getAttendancePercentage,
  getProjectedAttendance,
  getRecoveryClassesNeeded,
  getRiskLevel,
  getSafeBunks,
  getSuggestion,
  normalizeAttendance,
  sanitizeWholeNumber,
} from './utils/attendance'

function App() {
  const [totalInput, setTotalInput] = useState('120')
  const [attendedInput, setAttendedInput] = useState('96')
  const [skipSimulation, setSkipSimulation] = useState(0)
  const [attendSimulation, setAttendSimulation] = useState(0)

  const { total, attended } = useMemo(
    () => normalizeAttendance(totalInput, attendedInput),
    [totalInput, attendedInput],
  )

  const currentPercentage = useMemo(
    () => getAttendancePercentage(attended, total),
    [attended, total],
  )

  const safeBunks = useMemo(() => getSafeBunks(attended, total), [attended, total])
  const recoveryNeeded = useMemo(
    () => getRecoveryClassesNeeded(attended, total),
    [attended, total],
  )

  const projection = useMemo(
    () => getProjectedAttendance(attended, total, attendSimulation, skipSimulation),
    [attended, total, attendSimulation, skipSimulation],
  )

  const risk = useMemo(() => getRiskLevel(currentPercentage), [currentPercentage])
  const projectedRisk = useMemo(
    () => getRiskLevel(projection.percentage),
    [projection.percentage],
  )

  const strategyMessage = useMemo(
    () =>
      getSuggestion({
        attended,
        total,
        currentPercentage,
        safeBunks,
        recoveryNeeded,
        projectedPercentage: projection.percentage,
        skipSimulation,
        attendSimulation,
      }),
    [
      attended,
      total,
      currentPercentage,
      safeBunks,
      recoveryNeeded,
      projection.percentage,
      skipSimulation,
      attendSimulation,
    ],
  )

  const statusTone = {
    safe: 'safe',
    warn: 'warn',
    danger: 'danger',
  }

  return (
    <div className="relative min-h-screen overflow-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="ambient-bg" aria-hidden="true"></div>

      <main className="relative mx-auto flex w-full max-w-6xl flex-col gap-6">
        <section className="glass-card reveal" style={{ '--delay': '0.02s' }}>
          <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/80">
            Smart Attendance Predictor
          </p>
          <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-4xl font-black leading-tight text-white sm:text-5xl">
                {currentPercentage.toFixed(2)}%
              </h1>
              <p className="mt-2 text-slate-300">
                Current attendance based on your latest class record.
              </p>
            </div>
            <StatusPill
              label={risk.label}
              hint={risk.hint}
              tone={statusTone[risk.tone]}
            />
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            <FieldInput
              id="total-classes"
              label="Total Classes Conducted"
              value={totalInput}
              onChange={(event) => setTotalInput(event.target.value)}
            />
            <FieldInput
              id="classes-attended"
              label="Classes Attended"
              value={attendedInput}
              max={sanitizeWholeNumber(totalInput)}
              onChange={(event) => setAttendedInput(event.target.value)}
            />
          </div>
          <p className="mt-3 text-sm text-slate-400">
            Inputs are auto-corrected: no negative values and attended cannot exceed total.
          </p>
        </section>

        <section
          className="grid grid-cols-1 gap-4 md:grid-cols-3 reveal"
          style={{ '--delay': '0.09s' }}
        >
          <StatCard
            title="Safe Bunks Left"
            value={`${safeBunks}`}
            subtitle="Maximum classes you can skip without dropping below 75%."
            tone={safeBunks > 0 ? 'safe' : 'warn'}
          />
          <StatCard
            title="Classes Needed To Reach 75%"
            value={`${recoveryNeeded}`}
            subtitle="Minimum consecutive classes to recover to the safe threshold."
            tone={recoveryNeeded === 0 ? 'safe' : 'danger'}
          />
          <StatCard
            title="Projected Attendance"
            value={`${projection.percentage.toFixed(2)}%`}
            subtitle={`After simulation: ${projection.newAttended}/${projection.newTotal} classes.`}
            tone={projectedRisk.tone}
          />
        </section>

        <section
          className="grid gap-4 lg:grid-cols-[2fr_1fr] reveal"
          style={{ '--delay': '0.16s' }}
        >
          <article className="glass-card">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/80">
              Bunk Simulator
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">Plan your next moves</h2>
            <p className="mt-2 text-slate-300">
              Simulate future attendance by adjusting skips and attendance in real time.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              <SimulatorControl
                label="Classes to Skip"
                value={skipSimulation}
                max={25}
                onChange={(event) =>
                  setSkipSimulation(sanitizeWholeNumber(event.target.value))
                }
              />
              <SimulatorControl
                label="Classes to Attend"
                value={attendSimulation}
                max={25}
                onChange={(event) =>
                  setAttendSimulation(sanitizeWholeNumber(event.target.value))
                }
              />
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
              <p className="text-sm text-slate-300">Simulation Risk</p>
              <p className="mt-2 text-2xl font-extrabold text-white">
                {projectedRisk.label} • {projection.percentage.toFixed(2)}%
              </p>
            </div>
          </article>

          <article className="glass-card">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-200/80">
              Smart Suggestion
            </p>
            <h2 className="mt-2 text-2xl font-bold text-white">AI-style strategy</h2>
            <p className="mt-4 rounded-xl border border-cyan-200/20 bg-cyan-300/10 p-4 text-slate-100">
              {strategyMessage}
            </p>
            <p className="mt-3 text-sm text-slate-400">
              This guidance adapts instantly to your attendance and simulator inputs.
            </p>
          </article>
        </section>
      </main>
    </div>
  )
}

export default App
