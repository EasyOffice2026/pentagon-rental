import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './contexts/LanguageContext';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Fleet from './pages/Fleet';
import Contracts from './pages/Contracts';
import Income from './pages/Income';
import Expenses from './pages/Expenses';
import Purchases from './pages/Purchases';
import BankRecon from './pages/BankRecon';
import ProfitLoss from './pages/ProfitLoss';
import BalanceSheet from './pages/BalanceSheet';
import CashFlow from './pages/CashFlow';
import Projections from './pages/Projections';
import ImportData from './pages/ImportData';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/fleet" element={<Fleet />} />
            <Route path="/contracts" element={<Contracts />} />
            <Route path="/income" element={<Income />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/purchases" element={<Purchases />} />
            <Route path="/bank" element={<BankRecon />} />
            <Route path="/pl" element={<ProfitLoss />} />
            <Route path="/balance" element={<BalanceSheet />} />
            <Route path="/cashflow" element={<CashFlow />} />
            <Route path="/projections" element={<Projections />} />
            <Route path="/import" element={<ImportData />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  );
}
