import { Routes, Route } from "react-router-dom"
import DashboardLayout from "../components/DashboardLayout"
import PrivateRoute from "../components/PrivateRoute" // Import PrivateRoute
import DashboardHome from "./dashboard/DashboardHome"
import Workspaces from "./dashboard/Workspaces"
import SingleLookup from "./dashboard/SingleLookup"
import FileEnrichment from "./dashboard/FileEnrichment"
import ApiCockpit from "./dashboard/ApiCockpit"
import Integrations from "./dashboard/Integrations"
import Subscription from "./dashboard/Subscription"
import Billing from "./dashboard/Billing"
import Profile from "./dashboard/Profile"
import CreatePlan from "./dashboard/CreatePlan"
import BulkUpload from "./dashboard/BulkUpload"
import SubscriptionPage from "./dashboard/Subscriptiondone"
import AnalyticsDashboard from "./dashboard/Analytics"
// import EnrichmentDetail from "./dashboard/EnrichmentDetail/[id]"
import EnrichDetails from "./dashboard/EnrichDetails"
import ConfirmEmail from "./ConfirmEmail"


export default function Dashboard() {
  return (
    <Routes>
      <Route path="/" element={<DashboardLayout />}>
        {/* Protect all routes inside PrivateRoute */}
        {/* <Route element={<PrivateRoute />}> */}
          <Route index element={<DashboardHome />} />
          {/* <Route path="workspaces" element={<Workspaces />} /> */}
          <Route path="single-lookup" element={<SingleLookup />} />
          <Route path="file-enrichment" element={<FileEnrichment />} />
          <Route path="api" element={<ApiCockpit />} />
          <Route path="integrations" element={<Integrations />} />
          <Route path="subscription" element={<Subscription />} />
          <Route path="billing" element={<Billing />} />
          <Route path="profile" element={<Profile />} />
          <Route path="create-plan" element={<CreatePlan />} />
          <Route path="bulk-upload" element={<BulkUpload />} />
          <Route path="subscription-done" element={<SubscriptionPage />} />
          <Route path="analytics" element={<AnalyticsDashboard />} />
          <Route path="enrichment-details/:id" element={<EnrichDetails />} />
          {/* <Route path="confirm-email" element={<ConfirmEmail />} /> */}

          
          {/* <Route path="enrichment/:id" element={<EnrichDetails />} /> */}
        {/* </Route> */}
      </Route>
    </Routes>
  )
}
