"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Cell,
} from "recharts";
import {
  ChevronDown,
  Calendar,
  Download,
  Filter,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";

import {
  useProviderSuccessRate,
  useUserSubscriptionMetrics,
  useFinancialMetrics,
  useApiPerformance,
  useDataVerificationMetrics,
  useEnrichmentMetrics
} from "../../stores/analyticsHooks";

// Sample data for charts
const performanceData = [
  { name: "Jan", total: 4500, single: 1500, bulk: 2000, api: 1000 },
  { name: "Feb", total: 5200, single: 1800, bulk: 2200, api: 1200 },
  { name: "Mar", total: 4800, single: 1600, bulk: 2100, api: 1100 },
  { name: "Apr", total: 6000, single: 2000, bulk: 2500, api: 1500 },
  { name: "May", total: 5500, single: 1900, bulk: 2300, api: 1300 },
  { name: "Jun", total: 6500, single: 2200, bulk: 2700, api: 1600 },
];

const platformData = [
  { name: "Datagma", value: 25 },
  { name: "Snov.io", value: 15 },
  { name: "Hunter.io", value: 12 },
  { name: "Apollo", value: 18 },
  { name: "RocketReach", value: 10 },
  { name: "Others", value: 20 },
];

const userMetricsData = [
  { name: "Jan", active: 1200, new: 300, churned: 50 },
  { name: "Feb", active: 1350, new: 320, churned: 45 },
  { name: "Mar", active: 1400, new: 280, churned: 60 },
  { name: "Apr", active: 1500, new: 350, churned: 40 },
  { name: "May", active: 1650, new: 370, churned: 35 },
  { name: "Jun", active: 1800, new: 400, churned: 30 },
];

const subscriptionData = [
  { name: "Free", value: 30 },
  { name: "Basic", value: 25 },
  { name: "Pro", value: 35 },
  { name: "Enterprise", value: 10 },
];

const baseUrl = import.meta.env.VITE_API_BASE_URL;
const COLORS = [
  "#0088FE",
  "#00C49F",
  "#FFBB28",
  "#FF8042",
  "#8884d8",
  "#82ca9d",
];

export default function AnalyticsDashboard() {
  const [timeframe, setTimeframe] = useState("month");
  const { providerSuccessRate, loading: loadingProviderSuccessRate } =
    useProviderSuccessRate();
  const { providerEnrichmentTime, loading: loadingProviderEnrichmentTime } =
    useProviderSuccessRate();

  const { userSubscriptionMetrics, loading: userLoading } =
    useUserSubscriptionMetrics();
  const { financialMetrics, loading: financialLoading } = useFinancialMetrics();
  const { apiPerformance, loading: apiLoading } = useApiPerformance();

  const { dataVerificationMetrics, loading: loading } =
    useDataVerificationMetrics();

  const {enrichmentMetrics, loading: enrichmentloading} = useEnrichmentMetrics();

  if (financialLoading || !financialMetrics || apiLoading || !apiPerformance || userLoading || !userSubscriptionMetrics || enrichmentloading || !enrichmentMetrics) {
return (
  <div className="flex items-center justify-center h-96">
    <svg
      className="animate-spin h-20 w-20 text-[#2d327e]"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="11"
        stroke="currentColor"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v8H4z"
      ></path>
    </svg>
  </div>
);

  }

  const {
    total_revenue,
    revenue_per_user,
    refund_rate,
    credit_consumption,
    revenue_growth,
    subscription_plan_revenue,
  } = financialMetrics;

  const renderArrow = (change) => {
    const isNegative = change < 0;
    const Icon = isNegative ? ArrowDownRight : ArrowUpRight;
    const color = isNegative ? "text-red-500" : "text-green-500";
    return (
      <div className={`flex items-center ${color}`}>
        <Icon className="h-4 w-4" />
        <span className="text-sm ml-1">{Math.abs(change).toFixed(1)}%</span>
      </div>
    );
  };

  // if (apiLoading || !apiPerformance) {
  //   return <div className="p-6">Loading API Performance...</div>;
  // }

  const {
    total_requests,
    success_rate,
    avg_response_time,
    active_integrations,
    api_requests,
    top_integrations,
  } = apiPerformance;

  //   if (userLoading || !userSubscriptionMetrics) {
  //   return <div className="p-6">Loading user & subscription metrics...</div>;
  // }

  const {
    total_users,
    active_users,
    churn_rate,
    avg_lifetime_value,
    user_growth,
    subscription_distribution,
  } = userSubscriptionMetrics;

  console.log(subscription_distribution);

  const summaryCards = [
    {
      title: "Total Users",
      value: total_users?.value.toLocaleString() ?? 0,
      change: total_users?.change,
      isDown: false,
    },
    {
      title: "Active Users",
      value: active_users?.value.toLocaleString() ?? 0,
      change: active_users?.change,
      isDown: false,
    },
    {
      title: "Churn Rate",
      value: `${churn_rate?.value.toFixed(1) ?? 0}%`,
      change: churn_rate?.change,
      isDown: true,
    },
    {
      title: "Avg. Lifetime Value",
      value: `$${avg_lifetime_value?.value.toLocaleString() ?? 0}`,
      change: avg_lifetime_value?.change,
      isDown: false,
    },
  ];

    const {
    total_data_enriched,
    performance_metrics,
    data_enriched_by_search_type,
    data_enriched_by_platform,
  } = enrichmentMetrics;

  const performanceData = Object.entries(total_data_enriched.monthly || {}).map(
    ([month, value]) => ({
      name: month,
      single: data_enriched_by_search_type?.single_search || 0,
      bulk: data_enriched_by_search_type?.bulk_search || 0,
      api: 0,
    })
  );

  const platformData = Object.entries(data_enriched_by_platform || {}).map(
    ([name, value]) => ({
      name,
      value: parseFloat(value),
    })
  );
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      {/* Header */}
      <header className=" rounded-lg p-4 mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
        {/* <div className="flex items-center space-x-4">
          <div className="relative">
            <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
              <Calendar className="mr-2 h-4 w-4" />
              <span>
                {timeframe === "day"
                  ? "Daily"
                  : timeframe === "month"
                  ? "Monthly"
                  : "Yearly"}
              </span>
              <ChevronDown className="ml-2 h-4 w-4" />
            </button>

          </div>
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
            <Download className="mr-2 h-4 w-4" />
            Export
          </button>
          <button className="flex items-center px-4 py-2 border border-gray-300 rounded-md bg-white hover:bg-gray-50">
            <Filter className="mr-2 h-4 w-4" />
            Filters
          </button>
        </div> */}
      </header>

      {/* Dashboard Content */}
      <main>
        {/* Enrichment Performance Metrics */}
    <section className="mb-8">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-6">
          Enrichment Performance Metrics
        </h2>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <SummaryCard2
            title="Total Data Enriched"
            value={total_data_enriched.total}
            change={total_data_enriched.change}
            isPositive={total_data_enriched.change >= 0}
          />
          <SummaryCard2
            title="Success Rate"
            value={`${performance_metrics.success_rate.value}%`}
            change={performance_metrics.success_rate.change}
            isPositive={performance_metrics.success_rate.change >= 0}
          />
          <SummaryCard2
            title="Invalid Data Rate"
            value={`${performance_metrics.invalid_data_rate.value}%`}
            change={performance_metrics.invalid_data_rate.change}
            isPositive={performance_metrics.invalid_data_rate.change >= 0}
          />
          <SummaryCard2
            title="Catch-All Detection"
            value={`${performance_metrics.catch_all_detection.value}%`}
            change={performance_metrics.catch_all_detection.change}
            isPositive={performance_metrics.catch_all_detection.change >= 0}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-medium mb-4">
              Total Data Enriched
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={performanceData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="single" name="Single Search" fill="#8884d8" />
                  <Bar dataKey="bulk" name="Bulk Search" fill="#82ca9d" />
                  <Bar dataKey="api" name="API" fill="#ffc658" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-medium mb-4">
              Data Enriched by Platform
            </h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={platformData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                    label={({ name, percent }) =>
                      `${name} ${(percent * 100).toFixed(0)}%`
                    }
                  >
                    {platformData.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={COLORS[index % COLORS.length]}
                      />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>

        {/* User & Subscription Metrics */}
    {/* <section className="mb-8">
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-xl font-bold mb-6">User & Subscription Metrics</h2>


        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          {summaryCards.map((card, i) => (
            <div key={i} className="bg-gray-50 p-6 rounded-lg border border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-sm text-gray-500">{card.title}</p>
                  <h3 className="text-2xl font-bold mt-1">{card.value}</h3>
                </div>
                <div className="flex items-center text-green-500">
                  {card.isDown ? (
                    <ArrowDownRight className="h-4 w-4" />
                  ) : (
                    <ArrowUpRight className="h-4 w-4" />
                  )}
                  <span className="text-sm ml-1">{parseFloat(card.change).toFixed(1)}%</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-2">vs previous period</p>
            </div>
          ))}
        </div>


        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-medium mb-4">User Growth</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={user_growth}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="active"
                    name="Active Users"
                    stroke="#8884d8"
                    fill="#8884d8"
                  />
                  <Area
                    type="monotone"
                    dataKey="new"
                    name="New Users"
                    stroke="#82ca9d"
                    fill="#82ca9d"
                  />
                  <Area
                    type="monotone"
                    dataKey="churned"
                    name="Churned Users"
                    stroke="#ffc658"
                    fill="#ffc658"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>


          <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <h3 className="text-lg font-medium mb-4">Subscription Type Distribution</h3>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
<PieChart>
  <Pie
    data={(subscription_distribution || []).map(item => ({
      ...item,
      value: parseFloat(item.value), // convert string to number
    }))}
    cx="50%"
    cy="50%"
    labelLine={false}
    outerRadius={80}
    fill="#8884d8"
    dataKey="value"
    label={({ name, percent }) =>
      `${name} ${(percent * 100).toFixed(0)}%`
    }
  >
    {(subscription_distribution || []).map((_, index) => (
      <Cell
        key={`cell-${index}`}
        fill={COLORS[index % COLORS.length]}
      />
    ))}
  </Pie>
  <Tooltip />
</PieChart>

              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section> */}

        {/* Data Verification Metrics done */}
        <section className="mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">
              Data Verification Metrics
            </h2>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {[
                {
                  label: "Total Emails Verified",
                  value:
                    dataVerificationMetrics?.total_emails_verified?.value || 0,
                  change:
                    dataVerificationMetrics?.total_emails_verified?.change || 0,
                },
                {
                  label: "Total Phones Verified",
                  value:
                    dataVerificationMetrics?.total_phones_verified?.value || 0,
                  change:
                    dataVerificationMetrics?.total_phones_verified?.change || 0,
                },
                {
                  label: "Catch-All Emails",
                  value: dataVerificationMetrics?.catch_all_emails?.value || 0,
                  change:
                    dataVerificationMetrics?.catch_all_emails?.change || 0,
                },
                {
                  label: "Avg. Confidence Score",
                  value:
                    dataVerificationMetrics?.avg_confidence_score?.value || 0,
                  change:
                    dataVerificationMetrics?.avg_confidence_score?.change || 0,
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-gray-50 p-6 rounded-lg border border-gray-200"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-gray-500">{item.label}</p>
                      <h3 className="text-2xl font-bold mt-1">{item.value}</h3>
                    </div>
                    <div className="flex items-center text-green-500">
                      <ArrowUpRight className="h-4 w-4" />
                      <span className="text-sm ml-1">{item.change}</span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    vs previous period
                  </p>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Bar Chart */}
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-medium mb-4">
                  Email & Phone Verification
                </h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={(
                        dataVerificationMetrics?.verification_data || []
                      ).map((d) => ({
                        name: d.name,
                        emails: parseInt(d.emails) || 0,
                        phones: parseInt(d.phones) || 0,
                      }))}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Bar
                        dataKey="emails"
                        name="Emails Verified"
                        fill="#8884d8"
                      />
                      <Bar
                        dataKey="phones"
                        name="Phones Verified"
                        fill="#82ca9d"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Pie Chart */}
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-medium mb-4">
                  Phone Number Line Type
                </h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={(
                          dataVerificationMetrics?.phone_line_type || []
                        ).map((d) => ({
                          ...d,
                          value: parseFloat(d.value),
                        }))}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                      >
                        {(dataVerificationMetrics?.phone_line_type || []).map(
                          (_, index) => (
                            <Cell
                              key={`cell-${index}`}
                              fill={COLORS[index % COLORS.length]}
                            />
                          )
                        )}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Financial & Billing Metrics done */}
        {/* <section className="mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">
              Financial & Billing Metrics
            </h2>


            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">Total Revenue</p>
                    <h3 className="text-2xl font-bold mt-1">
                      ${parseFloat(total_revenue?.value || 0).toLocaleString()}
                    </h3>
                  </div>
                  {renderArrow(total_revenue?.change)}
                </div>
                <p className="text-xs text-gray-500 mt-2">vs previous period</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">Revenue Per User</p>
                    <h3 className="text-2xl font-bold mt-1">
                      $
                      {parseFloat(
                        revenue_per_user?.value || 0
                      ).toLocaleString()}
                    </h3>
                  </div>
                  {renderArrow(revenue_per_user?.change)}
                </div>
                <p className="text-xs text-gray-500 mt-2">vs previous period</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">Refund Rate</p>
                    <h3 className="text-2xl font-bold mt-1">
                      {parseFloat(refund_rate?.value || 0).toFixed(1)}%
                    </h3>
                  </div>
                  {renderArrow(refund_rate?.change)}
                </div>
                <p className="text-xs text-gray-500 mt-2">vs previous period</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">Credit Consumption</p>
                    <h3 className="text-2xl font-bold mt-1">
                      {parseFloat(
                        credit_consumption?.value || 0
                      ).toLocaleString()}
                    </h3>
                  </div>
                  {renderArrow(credit_consumption?.change)}
                </div>
                <p className="text-xs text-gray-500 mt-2">vs previous period</p>
              </div>
            </div>


            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-medium mb-4">Revenue Growth</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={revenue_growth?.map((item) => ({
                        month: item.month,
                        revenue: parseFloat(item.revenue),
                      }))}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip
                        formatter={(value) => [
                          `$${value.toLocaleString()}`,
                          "Revenue",
                        ]}
                      />
                      <Line
                        type="monotone"
                        dataKey="revenue"
                        name="Revenue"
                        stroke="#8884d8"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>


              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-medium mb-4">
                  Subscription Plan Revenue
                </h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={subscription_plan_revenue?.map((item) => ({
                          name: item.name,
                          value: parseFloat(item.value),
                        }))}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                      >
                        {subscription_plan_revenue?.map((_, index) => (
                          <Cell
                            key={`cell-${index}`}
                            fill={COLORS[index % COLORS.length]}
                          />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </section> */}

        {/* API & Integration Performance done */}
        <section className="mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">
              API & Integration Performance
            </h2>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              {[
                {
                  title: "Total API Requests",
                  value: total_requests.value?.toLocaleString() ?? 0,
                  change: total_requests.change,
                  suffix: "",
                },
                {
                  title: "Success Rate",
                  value: `${success_rate.value?.toFixed(1) ?? 0}%`,
                  change: success_rate.change,
                  suffix: "%",
                },
                {
                  title: "Avg. Response Time",
                  value: `${avg_response_time.value?.toFixed(0) ?? 0}ms`,
                  change: avg_response_time.change,
                  suffix: "ms",
                  isDown: true,
                },
                {
                  title: "Active Integrations",
                  value: active_integrations.value ?? 0,
                  change: active_integrations.change,
                },
              ].map((card, i) => (
                <div
                  key={i}
                  className="bg-gray-50 p-6 rounded-lg border border-gray-200"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm text-gray-500">{card.title}</p>
                      <h3 className="text-2xl font-bold mt-1">{card.value}</h3>
                    </div>
                    <div className="flex items-center text-green-500">
                      {card.isDown ? (
                        <ArrowDownRight className="h-4 w-4" />
                      ) : (
                        <ArrowUpRight className="h-4 w-4" />
                      )}
                      <span className="text-sm ml-1">
                        {parseFloat(card.change).toFixed(1)}
                        {card.suffix || "%"}
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    vs previous period
                  </p>
                </div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Area Chart */}
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-medium mb-4">API Requests</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={api_requests}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="name" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="success"
                        name="Successful Requests"
                        stroke="#82ca9d"
                        fill="#82ca9d"
                      />
                      <Area
                        type="monotone"
                        dataKey="failed"
                        name="Failed Requests"
                        stroke="#ff8042"
                        fill="#ff8042"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Bar Chart */}
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-medium mb-4">Top Integrations</h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      layout="vertical"
                      data={
                        top_integrations?.length > 0 ? top_integrations : []
                      }
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" />
                      <Tooltip />
                      <Bar dataKey="value" name="Usage %" fill="#8884d8" />
                    </BarChart>
                  </ResponsiveContainer>
                  {top_integrations?.length === 0 && (
                    <p className="text-center text-sm text-gray-500 mt-4">
                      No integration data available
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Data Source Performance done */}
        <section className="mb-8">
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-xl font-bold mb-6">Data Source Performance</h2>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">Avg. Success Rate</p>
                    <h3 className="text-2xl font-bold mt-1">87.5%</h3>
                  </div>
                  <div className="flex items-center text-green-500">
                    <ArrowUpRight className="h-4 w-4" />
                    <span className="text-sm ml-1">2.3%</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">vs previous period</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">Top Provider</p>
                    <h3 className="text-2xl font-bold mt-1">Datagma</h3>
                  </div>
                  <div className="flex items-center text-green-500">
                    <span className="text-sm ml-1">92%</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">success rate</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">
                      Avg. Enrichment Time
                    </p>
                    <h3 className="text-2xl font-bold mt-1">1.8s</h3>
                  </div>
                  <div className="flex items-center text-green-500">
                    <ArrowDownRight className="h-4 w-4" />
                    <span className="text-sm ml-1">0.3s</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">vs previous period</p>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500">Active Data Sources</p>
                    <h3 className="text-2xl font-bold mt-1">21</h3>
                  </div>
                  <div className="flex items-center text-green-500">
                    <ArrowUpRight className="h-4 w-4" />
                    <span className="text-sm ml-1">2</span>
                  </div>
                </div>
                <p className="text-xs text-gray-500 mt-2">vs previous period</p>
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-medium mb-4">
                  Data Provider Success Rate
                </h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      layout="vertical"
                      data={providerSuccessRate || []}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" domain={[0, 100]} />
                      <YAxis dataKey="name" type="category" />
                      <Tooltip
                        formatter={(value) => [`${value}%`, "Success Rate"]}
                      />
                      <Bar
                        dataKey="success"
                        name="Success Rate %"
                        fill="#8884d8"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
                <h3 className="text-lg font-medium mb-4">
                  Enrichment Time by Provider
                </h3>
                <div className="h-80">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      layout="vertical"
                      data={providerEnrichmentTime || []}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis type="number" />
                      <YAxis dataKey="name" type="category" />
                      <Tooltip
                        formatter={(value) => [`${value}s`, "Avg. Time"]}
                      />
                      <Bar
                        dataKey="time"
                        name="Avg. Time (seconds)"
                        fill="#82ca9d"
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
// ✅ Helper for summary cards
function SummaryCard2({ title, value, change, isPositive }) {
  const Icon = isPositive ? ArrowUpRight : ArrowDownRight;
  const colorClass = isPositive ? "text-green-500" : "text-red-500";

  return (
    <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
      <div className="flex justify-between items-start">
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h3 className="text-2xl font-bold mt-1">{value}</h3>
        </div>
        <div className={`flex items-center ${colorClass}`}>
          <Icon className="h-4 w-4" />
          <span className="text-sm ml-1">{change}%</span>
        </div>
      </div>
      <p className="text-xs text-gray-500 mt-2">vs previous period</p>
    </div>
  );
}