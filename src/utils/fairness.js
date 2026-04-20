export function getMemberName(members, memberId) {
  if (!memberId || memberId === 'shared') return 'Shared'
  return members.find((member) => member.id === memberId)?.name ?? 'Unknown'
}

export function calculateMemberPoints(chores, memberId) {
  return chores
    .filter((chore) => chore.assignedTo === memberId && chore.status === 'done')
    .reduce((total, chore) => total + Number(chore.points || 0), 0)
}

export function buildFairnessData(chores, members) {
  const totalPoints = chores
    .filter((chore) => chore.status === 'done')
    .reduce((total, chore) => total + Number(chore.points || 0), 0)

  return members.map((member) => {
    const points = calculateMemberPoints(chores, member.id)
    const percentage = totalPoints ? Math.round((points / totalPoints) * 100) : 0

    return {
      id: member.id,
      name: member.name,
      points,
      percentage,
    }
  })
}

export function getHouseholdBalanceScore(fairnessData) {
  const activeMembers = fairnessData.filter((member) => member.points > 0)

  if (activeMembers.length <= 1) return 35

  const percentages = fairnessData.map((member) => member.percentage)
  const max = Math.max(...percentages)
  const min = Math.min(...percentages)
  const spread = max - min

  return Math.max(0, Math.min(100, 100 - spread))
}

export function getFairnessLabel(score) {
  if (score >= 90) return 'Balanced home, peaceful vibes'
  if (score >= 70) return 'Mostly fair'
  if (score >= 45) return 'Someone is carrying'
  return 'Chore democracy has collapsed'
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}
