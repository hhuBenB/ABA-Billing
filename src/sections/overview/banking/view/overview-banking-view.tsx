'use client';

import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import CardContent from '@mui/material/CardContent';

import { CONFIG } from 'src/global-config';
import { DashboardContent } from 'src/layouts/dashboard';
import { _bankingRecentTransitions } from 'src/_mock';

import { Upload } from 'src/components/upload';
import { Iconify } from 'src/components/iconify/iconify';

import { BankingAuditFindings } from '../banking-audit-findings';
import { BankingBalanceStatistics } from '../banking-balance-statistics';
import { BankingRecentTransitions } from '../banking-recent-transitions';
import { BankingExpensesCategories } from '../banking-expenses-categories';

// ----------------------------------------------------------------------

const _auditFindings = [
  {
    id: '1',
    title: 'Duplicate Receipt Found',
    description: 'Receipt #12345 matches Receipt #98765',
    severity: 'error' as const,
  },
  {
    id: '2',
    title: 'Mismatched Totals',
    description: 'Line items sum (100) does not match total (110)',
    severity: 'error' as const,
  },
  {
    id: '3',
    title: 'Suspicious Category',
    description: 'Alcohol purchase detected in Receipt #555',
    severity: 'warning' as const,
  },
  {
    id: '4',
    title: 'Missing VAT Number',
    description: 'Vendor "Unknown" missing VAT ID',
    severity: 'info' as const,
  },
];

export function OverviewBankingView() {
  return (
    <DashboardContent maxWidth="xl">
      <Grid container spacing={3}>
        <Grid size={{ xs: 12, md: 7, lg: 8 }}>
          <Box sx={{ gap: 3, display: 'flex', flexDirection: 'column' }}>
            <BankingBalanceStatistics
              title="Monthly Spending Trend"
              subheader="Statistics on balance over time"
              chart={{
                series: [
                  {
                    name: 'Weekly',
                    categories: ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'],
                    data: [
                      { name: 'Income', data: [24, 41, 35, 151, 49] },
                      { name: 'Savings', data: [24, 56, 77, 88, 99] },
                      { name: 'Investment', data: [40, 34, 77, 88, 99] },
                    ],
                  },
                  {
                    name: 'Monthly',
                    categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'],
                    data: [
                      { name: 'Income', data: [83, 112, 119, 88, 103, 112, 114, 108, 93] },
                      { name: 'Savings', data: [46, 46, 43, 58, 40, 59, 54, 42, 51] },
                      { name: 'Investment', data: [25, 40, 38, 35, 20, 32, 27, 40, 21] },
                    ],
                  },
                  {
                    name: 'Yearly',
                    categories: ['2018', '2019', '2020', '2021', '2022', '2023'],
                    data: [
                      { name: 'Income', data: [76, 42, 29, 41, 27, 96] },
                      { name: 'Savings', data: [46, 44, 24, 43, 44, 43] },
                      { name: 'Investment', data: [23, 22, 37, 38, 32, 25] },
                    ],
                  },
                ],
              }}
            />

            <BankingExpensesCategories
              title="Spend by Category"
              chart={{
                series: [
                  { label: 'Entertainment', value: 22 },
                  { label: 'Fuel', value: 18 },
                  { label: 'Fast food', value: 16 },
                  { label: 'Cafe', value: 17 },
                  { label: 'Сonnection', value: 14 },
                  { label: 'Healthcare', value: 22 },
                  { label: 'Fitness', value: 10 },
                  { label: 'Supermarket', value: 21 },
                ],
                icons: [
                  <Iconify icon="solar:gamepad-bold" />,
                  <Iconify icon="solar:electric-refueling-bold" />,
                  <Iconify icon="custom:fast-food-fill" />,
                  <Iconify icon="solar:tea-cup-bold" />,
                  <Iconify icon="solar:smartphone-2-bold" />,
                  <Iconify icon="solar:medical-kit-bold" />,
                  <Iconify icon="solar:dumbbell-large-minimalistic-bold" />,
                  <Iconify icon="solar:cart-3-bold" />,
                ],
              }}
            />

            <BankingRecentTransitions
              title="Recent Receipts"
              tableData={_bankingRecentTransitions}
              headCells={[
                { id: 'description', label: 'Description' },
                { id: 'date', label: 'Date' },
                { id: 'amount', label: 'Amount' },
                { id: 'status', label: 'Status' },
                { id: '' },
              ]}
            />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 5, lg: 4 }}>
          <Box sx={{ gap: 3, display: 'flex', flexDirection: 'column' }}>
            <BankingAuditFindings
              title="Audit Findings"
              subheader="Recent alerts requiring attention"
              list={_auditFindings}
            />
          </Box>
        </Grid>

        <Grid size={{ xs: 12, md: 12 }}>
            <Card sx={{ mb: 3 }}>
                <CardHeader title="Upload Receipts" subheader="Drag and drop or click to upload" />
                <CardContent>
                    <Upload />
                </CardContent>
            </Card>
        </Grid>
      </Grid>
    </DashboardContent>
  );
}
