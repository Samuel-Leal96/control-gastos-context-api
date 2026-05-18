export type BudgetActions =
    { type: 'add-budget', payload: number }

export type BudgetState = {
    budget: number
}