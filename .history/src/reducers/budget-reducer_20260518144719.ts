export type BudgetActions =
    { type: 'add-budget', payload: number }

export type BudgetState = {
    budget: number
}

export const initialState: BudgetState = {
    budget: 0
}