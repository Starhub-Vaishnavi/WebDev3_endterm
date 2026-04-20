/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useState } from 'react'
import {
  demoChores,
  demoEvents,
  demoExpenses,
  demoGroceries,
  demoMembers,
  demoSnackLogs,
  demoSnacks,
} from '../data/seedData'
import { useLocalStorage } from '../hooks/useLocalStorage'

const HouseholdContext = createContext(null)

function makeId(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`
}

export function HouseholdProvider({ children }) {
  const [household, setHousehold] = useLocalStorage('flatmate-household', {
    id: 'house-302',
    name: 'Crib 302',
    inviteCode: 'CHAOS302',
    monthlyBudget: 15000,
    mood: 'Mildly chaotic',
  })
  const [members, setMembers] = useLocalStorage('flatmate-members', demoMembers)
  const [chores, setChores] = useLocalStorage('flatmate-chores', demoChores)
  const [groceries, setGroceries] = useLocalStorage('flatmate-groceries', demoGroceries)
  const [snacks, setSnacks] = useLocalStorage('flatmate-snacks', demoSnacks)
  const [snackLogs, setSnackLogs] = useLocalStorage('flatmate-snack-logs', demoSnackLogs)
  const [expenses, setExpenses] = useLocalStorage('flatmate-expenses', demoExpenses)
  const [events, setEvents] = useLocalStorage('flatmate-events', demoEvents)
  const [activeMemberId, setActiveMemberId] = useState('m1')

  useEffect(() => {
    setChores((current) =>
      current.map((chore) =>
        chore.notItStatus === 'requested' && chore.notItUsedBy !== chore.assignedTo
          ? { ...chore, notItStatus: 'none', notItUsedBy: undefined }
          : chore,
      ),
    )
  }, [setChores])

  useEffect(() => {
    setMembers((current) =>
      current.map((member) => ({
        ...member,
        notItPassesLeft: Math.max(member.notItPassesLeft ?? 0, 5),
      })),
    )
  }, [setMembers])

  const addChore = (chore) => {
    setChores((current) => [
      {
        ...chore,
        id: makeId('chore'),
        status: 'pending',
        notItStatus: 'none',
        points: Number(chore.points),
      },
      ...current,
    ])
  }

  const updateChoreStatus = (choreId, status) => {
    setChores((current) =>
      current.map((chore) => (chore.id === choreId ? { ...chore, status } : chore)),
    )
  }

  const requestNotIt = (choreId) => {
    const member = members.find((item) => item.id === activeMemberId)
    const chore = chores.find((item) => item.id === choreId)

    if (
      !member ||
      !chore ||
      chore.assignedTo !== activeMemberId ||
      chore.status === 'done' ||
      chore.notItStatus === 'requested' ||
      member.notItPassesLeft <= 0
    ) {
      return false
    }

    setMembers((current) =>
      current.map((item) =>
        item.id === activeMemberId
          ? { ...item, notItPassesLeft: item.notItPassesLeft - 1 }
          : item,
      ),
    )
    setChores((current) =>
      current.map((chore) =>
        chore.id === choreId
          ? { ...chore, notItStatus: 'requested', notItUsedBy: activeMemberId }
          : chore,
      ),
    )
    return true
  }

  const acceptSwap = (choreId, memberId = activeMemberId) => {
    const chore = chores.find((item) => item.id === choreId)
    if (!chore || chore.notItStatus !== 'requested' || chore.notItUsedBy === memberId) return false

    setChores((current) =>
      current.map((chore) =>
        chore.id === choreId
          ? {
              ...chore,
              assignedTo: memberId,
              notItStatus: 'accepted',
              swapAcceptedBy: memberId,
            }
          : chore,
      ),
    )
    return true
  }

  const addGrocery = (item) => {
    setGroceries((current) => [{ ...item, id: makeId('grocery'), purchased: false }, ...current])
  }

  const toggleGrocery = (itemId) => {
    setGroceries((current) =>
      current.map((item) => (item.id === itemId ? { ...item, purchased: !item.purchased } : item)),
    )
  }

  const addSnack = (snack) => {
    setSnacks((current) => [
      { ...snack, id: makeId('snack'), quantity: Number(snack.quantity), status: 'Safe' },
      ...current,
    ])
  }

  const reportSnack = (snackId) => {
    const snack = snacks.find((item) => item.id === snackId)
    setSnacks((current) =>
      current.map((item) =>
        item.id === snackId
          ? { ...item, quantity: 0, status: 'Investigation pending', lastTakenBy: activeMemberId }
          : item,
      ),
    )
    setSnackLogs((current) => [
      {
        id: makeId('log'),
        message: `${snack?.name ?? 'Snack'} was reported missing. Snack court is now in session.`,
        userId: activeMemberId,
        createdAt: new Date().toLocaleString('en-IN'),
      },
      ...current,
    ])
  }

  const addExpense = (expense) => {
    setExpenses((current) => [
      {
        ...expense,
        id: makeId('expense'),
        amount: Number(expense.amount),
        sharedWith: members.map((member) => member.id),
        status: 'unsettled',
      },
      ...current,
    ])
  }

  const toggleExpenseStatus = (expenseId) => {
    setExpenses((current) =>
      current.map((expense) =>
        expense.id === expenseId
          ? { ...expense, status: expense.status === 'settled' ? 'unsettled' : 'settled' }
          : expense,
      ),
    )
  }

  const addEvent = (event) => {
    setEvents((current) => [{ ...event, id: makeId('event') }, ...current])
  }

  const updateMood = (mood) => setHousehold((current) => ({ ...current, mood }))

  const value = {
    household,
    members,
    chores,
    groceries,
    snacks,
    snackLogs,
    expenses,
    events,
    activeMemberId,
    activeMember: members.find((member) => member.id === activeMemberId),
    setActiveMemberId,
    addChore,
    updateChoreStatus,
    requestNotIt,
    acceptSwap,
    addGrocery,
    toggleGrocery,
    addSnack,
    reportSnack,
    addExpense,
    toggleExpenseStatus,
    addEvent,
    updateMood,
  }

  return <HouseholdContext.Provider value={value}>{children}</HouseholdContext.Provider>
}

export function useHousehold() {
  const context = useContext(HouseholdContext)
  if (!context) throw new Error('useHousehold must be used inside HouseholdProvider')
  return context
}
