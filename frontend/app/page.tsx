/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { Translation } from "@/type";
import React, { useEffect, useState } from "react";
import api from "@/lib/api";
import toast from "react-hot-toast";
import { formatDate } from '../lib/api';
import {
	ArrowDownCircle,
	ArrowUpCircle,
	WalletIcon,
	Activity,
  TrendingUp,
  TrendingDown,
  Trash,
  PlusCircle,
} from "lucide-react";

function Page() {

	const [transactions, setTransactions] = useState<Translation[]>([]);
	const [loading, setLoading] = useState(false);
  const [creating, setCreating] = useState(false);
  const [text, setText] = useState("");
  const [amount, setAmount] = useState<number | "">(0);

	const getTransactions = async () => {
		setLoading(true);
		try {
			const rest = await api.get<Translation[]>("/transactions/");
			setTransactions(rest.data);
			toast.success("Transactions fetched successfully");
		} catch (error) {
			console.log(error);
			toast.error("Failed to fetch transactions");
		} finally {
			setLoading(false);
		}
	};

	const deleteTransactions = async (id:string) => {
		try {
			const rest = await api.delete<Translation[]>(`/transactions/${id}/`);
			getTransactions();
			toast.success("Transaction deleted successfully");
		} catch (error) {
			console.log(error);
			toast.error("Failed to delete transaction");
		} 
	};
	const addTransactions = async () => {

    setCreating(true);
    if(text.trim() === "" || amount === 0 || amount === "") {
      toast.error("Please enter a valid text and amount");
      return;
    }


		try {
			const rest = await api.post<Translation[]>(`/transactions/`, {
        texte: text,
        amount: amount,
      });
			getTransactions();
			toast.success("Transaction added successfully");
      setText("");
      setAmount(0);
		} catch (error) {
			console.log(error);
			toast.error("Failed to add transaction");
		} finally {
			setCreating(false);
		}
	};

	useEffect(() => {
		getTransactions();
	}, []);

	const amounts = transactions.map(
		(transaction) => Number(transaction.amount) || 0,
	);
	const balance = amounts.reduce((acc, amount) => acc + amount, 0) || 0;
	const income =
		amounts
			.filter((amount) => amount > 0)
			.reduce((acc, amount) => acc + amount, 0) || 0;
	const expense =
		amounts
			.filter((amount) => amount < 0)
			.reduce((acc, amount) => acc + amount, 0) || 0;
	const ratio = income !== 0 ? (expense / income) * 100 : 0;

	return (
		<div className="w-2/3 flex flex-col gap-4">
			<div className="flex justify-between items-center rounded-2xl border-2 border-warning/10 border-dashed bg-warning/5 p-5">
				<div className="flex flex-col gap-1">
					<div className="badge badge-soft badge-warning gap-2">
						<WalletIcon className="h-6 w-6 text-warning" />
						<div className="text-sm font-medium text-warning">
							Balance
						</div>
					</div>

					<div className="stat-value">
						{balance.toLocaleString("en-US", {
							style: "currency",
							currency: "USD",
						})}
					</div>
				</div>

				<div className="flex flex-col gap-1">
					<div className="badge badge-soft badge-success gap-2">
						<ArrowUpCircle className="h-6 w-6 text-success" />
						<div className="text-sm font-medium text-success">
							Income
						</div>
					</div>

					<div className="stat-value">
						{income.toLocaleString("en-US", {
							style: "currency",
							currency: "USD",
						})}
					</div>
				</div>

				<div className="flex flex-col gap-1">
					<div className="badge badge-soft  badge-error gap-2">
						<ArrowDownCircle className="h-6 w-6 text-error" />
						<div className="text-sm font-medium text-error">
							Expenses
						</div>
					</div>

					<div className="stat-value">
						{expense.toLocaleString("en-US", {
							style: "currency",
							currency: "USD",
						})}
					</div>
				</div>
			</div>

			<div className="rounded-2xl border-2 border-warning/10 border-dashed bg-warning/5 p-5">
				<div className="flex justify-between items-center mb-4">
					<div className="badge badge-soft badge-info gap-2">
						<Activity className="h-6 w-6 text-info" />
						<div className="text-sm font-medium text-info">
							Expense VS Income
						</div>
					</div>
					<div>{ratio.toFixed(0)}%</div>
				</div>

				<progress
					className="progress progress-warning w-full"
					value={Math.abs(ratio)}
					max={100}
				></progress>
			</div>

			{/* le modal */}

      {/* The button to open modal */}
        <label htmlFor="my_modal_7" className="btn btn-warning ">
          <PlusCircle className="h-4 w-4" />
          Ajouter une transaction
          </label>

        {/* Put this part before </body> tag */}
        <input type="checkbox" id="my_modal_7" className="modal-toggle" />
        <div className="modal backdrop-blur-xs" role="dialog">
          <div className="modal-box border-2 border-warning/10 border-dashed bg-warning/5">
            <h3 className="text-lg font-bold">Ajouter une transaction</h3>
            {/* <p className="py-4">This modal works with a hidden checkbox!</p> */}

            <div className="flex flex-col gap-4 mt-4">
              
              <div className="flex flex-col gap-2">
                <label className="form-label">Text</label>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  placeholder="Description"
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="form-label">Amount</label>
                <input
                  type="number"
                  className="input input-bordered w-full"
                  placeholder="Amount"
                  value={amount}
                  onChange={(e) => setAmount( e.target.value ? parseFloat(e.target.value) : 0)}
                />
              </div>

              {
                creating ? (
                  <button className="btn btn-warning loading">
                    <PlusCircle className="h-4 w-4" />
                    Ajouter
                  </button>
                ) : (
                  <button onClick={addTransactions} className="btn btn-warning">
                    <PlusCircle className="h-4 w-4" />
                    Ajouter
                  </button>
                )
              }

             
            </div>
          </div>
          <label className="modal-backdrop" htmlFor="my_modal_7">Close</label>
        </div>




			<div className="overflow-x-auto rounded-2xl border-2 border-warning/10 border-dashed bg-warning/5 ">
				<table className="table">
					{/* head */}
					<thead>
						<tr>
							<th>#</th>
							<th>Description</th>
							<th>amount</th>
							<th>Date</th>
							<th>Action</th>
						</tr>
					</thead>
					<tbody>
						{/* row 1 */}


            {
              transactions.map((transaction, index) => (
                <tr key={transaction.id}>
                  <th>{index + 1}</th>
                  <td>{transaction.texte}</td>
                  <td>{transaction.amount > 0 ? 
                  (
                    <TrendingUp className="h-6 w-6 text-success" />
                  )
                :
                (
                  <TrendingDown className="h-6 w-6 text-error" />
                )}</td>
                  <td>{formatDate(transaction.created_at)}</td>

                  <td>
                    {/* <button className="btn btn-ghost btn-xs">Edit</button> */}
                    <button onClick={() => deleteTransactions(transaction.id)} className="btn btn-error btn-soft">
                      <Trash className="h-6 w-6 text-error" />
                    </button>
                  </td>
                </tr>
              ))
            }
					
					</tbody>
				</table>
			</div>
		</div>
	);
}

export default Page;
