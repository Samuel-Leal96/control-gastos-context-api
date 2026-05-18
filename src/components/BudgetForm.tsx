import React, { useMemo, useState } from "react"

export default function BudgetForm() {

    const [budget, setBudget] = useState(0);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        console.log('Value', e.target.valueAsNumber);
        setBudget(e.target.valueAsNumber);
    }

    const isValid = useMemo(() => {
        return isNaN(budget) || budget <= 0;
    }, [budget])

    return (
        <form className="space-y-5">

            <div className="flex flex-col space-y-5">
                <label htmlFor="budget" className="text-4xl text-blue-600 font-bold text-center">
                    Definir presupuesto
                </label>

                <input
                    id="budgetID"
                    type="number"
                    className="w-full bg-white border border-gray-200 p-2"
                    placeholder="Define tu presupuesto"
                    name="budget"
                    value={budget}
                    onChange={handleChange}
                />

            </div>

            <input
                type="submit"
                value="Definir presupuesto"
                className="bg-blue-600 hover:bg-blue-700 text-white uppercase font-bold w-full p-3 cursor-pointer transition-colors disabled:opacity-40"
                disabled={isValid}
            />

        </form>
    )
}
