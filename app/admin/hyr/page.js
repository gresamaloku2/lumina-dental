import Login from "../../../components/Login";
import { demoAccounts } from "../../../lib/accounts";
export default function Page() { return <Login admin accounts={demoAccounts()} />; }
