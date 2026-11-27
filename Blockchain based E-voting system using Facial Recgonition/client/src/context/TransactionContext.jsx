import React, { useState } from "react";
import { ethers } from 'ethers';
import { contractABI, contractAddress } from "../utils/Constant";

export const TransactionContext = React.createContext();

const { ethereum } = window;

export const TransactionProvider = ({ children }) => {
  const [currentAccount, setCurrentAccount] = useState("");
  const [transactionCount, setTransactionCount] = useState(localStorage.getItem("transactionCount"));
  const [transactions, setTransactions] = useState([]);

  const createEthereumContract = () => {
    const provider = new ethers.providers.Web3Provider(ethereum);
    const signer = provider.getSigner();
    const transactionContract = new ethers.Contract(contractAddress, contractABI, signer);

    return transactionContract;
  };

  const connectWallet = async () => {
    try {
      if (!ethereum) return alert("Please install MetaMask.");

      const accounts = await ethereum.request({
        method: "eth_requestAccounts",
      });

      setCurrentAccount(accounts[0]);
    } catch (error) {
      console.log(error);
      throw new Error("No ethereum object");
    }
  };

  const sendTransaction = async (election_id, candidate_id, user_id) => {
    try {
      if (ethereum) {
        const provider = new ethers.providers.Web3Provider(ethereum);
        const signer = provider.getSigner();

        // Resolve active address directly from signer if React state has not updated yet
        const activeAddress = currentAccount || (await signer.getAddress());

        // Validate account has sufficient gas balance on the local network
        try {
          const balance = await provider.getBalance(activeAddress);
          if (balance.isZero()) {
            return {
              valid: false,
              mess: "Connected account has 0 ETH. Please switch to an imported Ganache test account with funds.",
            };
          }
        } catch (balErr) {
          console.warn("Could not check account balance:", balErr);
        }

        const transactionsContract = new ethers.Contract(contractAddress, contractABI, signer);

        const transactionHash = await transactionsContract.addToBlockchain(
          activeAddress,
          user_id,
          election_id,
          candidate_id
        );

        console.log(`Loading - ${transactionHash.hash}`);
        await transactionHash.wait();
        console.log(`Success - ${transactionHash.hash}`);

        const transactionsCount = await transactionsContract.getTransactionCount();
        setTransactionCount(transactionsCount.toNumber());

        return { valid: true, mess: "Transaction Successful", txHash: transactionHash.hash };
      } else {
        console.log("No ethereum object");
        return { valid: false, mess: "No ethereum object" };
      }
    } catch (error) {
      console.error("sendTransaction error details:", error);
      if (error.code === "ACTION_REJECTED" || error.code === 4001) {
        return { valid: false, mess: "User Rejected Transaction" };
      } else {
        const errorMsg =
          error?.reason ||
          error?.data?.message ||
          error?.error?.message ||
          error?.message ||
          "Internal Send Transaction Error";
        return { valid: false, mess: errorMsg };
      }
    }
  };

  const getAllTransactions = async () => {
    try {
      if (ethereum) {
        const transactionsContract = createEthereumContract();

        const availableTransactions = await transactionsContract.getAllTransaction();

        const structuredTransactions = availableTransactions.map((transaction) => ({
          addressFrom: transaction.from,
          timestamp: new Date(transaction.timestamp.toNumber() * 1000).toLocaleString(),
          election_id: transaction.election_id,
          candidate_id: transaction.candidate_id,
          user_id: transaction.user_id,
        }));

        setTransactions(structuredTransactions);
        return structuredTransactions;
      } else {
        console.log("Ethereum is not present");
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <TransactionContext.Provider
      value={{
        connectWallet,
        currentAccount,
        sendTransaction,
        getAllTransactions,
        transactions,
      }}
    >
      {children}
    </TransactionContext.Provider>
  );
};
