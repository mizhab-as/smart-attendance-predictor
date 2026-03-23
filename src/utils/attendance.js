const DEFAULT_TARGET = 75

const roundToTwo = (value) => Math.round(value * 100) / 100

export const sanitizeWholeNumber = (value) => {
  const parsed = Number.parseInt(value, 10)

  if (Number.isNaN(parsed) || parsed < 0) {
    return 0
  }

  return parsed
}

export const normalizeAttendance = (totalInput, attendedInput) => {
  const total = sanitizeWholeNumber(totalInput)
  const attended = Math.min(sanitizeWholeNumber(attendedInput), total)

  return { total, attended }
}

export const getAttendancePercentage = (attended, total) => {
  if (total <= 0) {
    return 0
  }

  return roundToTwo((attended / total) * 100)
}

export const getRiskLevel = (percentage) => {
  if (percentage >= 80) {
    return {
      tone: 'safe',
      label: 'Safe Zone',
      hint: 'You are well above the danger threshold.',
    }
  }

  if (percentage >= DEFAULT_TARGET) {
    return {
      tone: 'warn',
      label: 'Caution Zone',
      hint: 'You are near 75%. Plan classes carefully.',
    }
  }

  return {
    tone: 'danger',
    label: 'Red Alert',
    hint: 'You are below 75%. Recovery needed immediately.',
  }
}

export const getSafeBunks = (attended, total, target = DEFAULT_TARGET) => {
  if (total <= 0 || attended <= 0) {
    return 0
  }

  const rawMax = (attended * 100) / target - total
  return Math.max(0, Math.floor(rawMax))
}

export const getRecoveryClassesNeeded = (attended, total, target = DEFAULT_TARGET) => {
  if (total <= 0) {
    return 0
  }

  const numerator = target * total - 100 * attended
  if (numerator <= 0) {
    return 0
  }

  const denominator = 100 - target
  return Math.max(0, Math.ceil(numerator / denominator))
}

export const getProjectedAttendance = (attended, total, attendSimulation, skipSimulation) => {
  const attendSim = sanitizeWholeNumber(attendSimulation)
  const skipSim = sanitizeWholeNumber(skipSimulation)

  const newAttended = attended + attendSim
  const newTotal = total + attendSim + skipSim

  return {
    newAttended,
    newTotal,
    percentage: getAttendancePercentage(newAttended, newTotal),
  }
}

export const getSuggestion = ({
  attended,
  total,
  currentPercentage,
  safeBunks,
  recoveryNeeded,
  projectedPercentage,
  skipSimulation,
  attendSimulation,
}) => {
  if (total === 0) {
    return 'Start tracking from your first class. Add total and attended classes to unlock predictions.'
  }

  if (currentPercentage < DEFAULT_TARGET) {
    if (recoveryNeeded <= 0) {
      return 'You are close to safety. Attend the next class to create a comfortable buffer.'
    }

    return `Attend the next ${recoveryNeeded} class${recoveryNeeded === 1 ? '' : 'es'} continuously to cross ${DEFAULT_TARGET}%.`
  }

  if (skipSimulation > 0 && projectedPercentage < DEFAULT_TARGET) {
    const extraAttendance = getRecoveryClassesNeeded(attended, total + skipSimulation)

    return `If you skip ${skipSimulation} now, you will drop below ${DEFAULT_TARGET}%. Attend ${extraAttendance} class${extraAttendance === 1 ? '' : 'es'} first.`
  }

  if (safeBunks > 0) {
    if (attendSimulation > 0 && projectedPercentage >= 80) {
      return `Great move. Attending ${attendSimulation} now keeps you strong at ${projectedPercentage}%. You can still skip ${safeBunks} safely.`
    }

    return `You can skip ${safeBunks} class${safeBunks === 1 ? '' : 'es'} safely right now. Keep a cushion above ${DEFAULT_TARGET}%.`
  }

  if (currentPercentage >= DEFAULT_TARGET && currentPercentage < 76) {
    return 'You are on the edge. Attend the next 2 to 3 classes before taking any bunk.'
  }

  return 'Avoid skipping right now. Attend the next class to build a safe attendance buffer.'
}
