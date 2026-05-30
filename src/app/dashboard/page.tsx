'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { Bug, Leaf, Lightbulb, Droplet, Search, Download } from 'lucide-react';
import { STATS, MOCK_PLANTATIONS, RECENT_ACTIVITY, DEMO_USER, CHART_DATA } from '@/lib/data';
import { formatDate } from '@/lib/utils';
import { AppHeader } from '@/components/layout';
import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from '@/components/ui/card';
import { StatCard } from '@/components/ui/stat-card'; // Assuming this component exists
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Table,
  TableHeader,
  TableRow,
  TableHead,
  TableBody,
  TableCell,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input'; // Assuming Input component
import { BarChart } from '@/components/charts/bar-chart'; // Assuming BarChart component

type Plantation = (typeof MOCK_PLANTATIONS)[number];

export default function DashboardPage() {
  const [selectedRow, setSelectedRow] = useState<Plantation | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  useEffect(() => {
    if (toastMsg) {
      const timer = setTimeout(() => {
        setToastMsg(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [toastMsg]);

  const filteredPlantations = useMemo(() => {
    if (!searchQuery) {
      return MOCK_PLANTATIONS;
    }
    return MOCK_PLANTATIONS.filter(plantation =>
      plantation.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plantation.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
      plantation.status.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [searchQuery]);

  const handleExportCSV = () => {
    const headers = ['ID', 'Name', 'Type', 'Status', 'Last Check', 'Location', 'Growth Stage', 'Disease Detected', 'Recommendation Applied'];
    const rows = filteredPlantations.map(p => [
      p.id,
      p.name,
      p.type,
      p.status,
      p.lastCheck,
      p.location,
      p.growthStage,
      p.diseaseDetected || '',
      p.recommendationApplied || '',
    ]);

    let csvContent = headers.join(',') + '\n';
    rows.forEach(row => {
      csvContent += row.map(e => `"${e}"`).join(',') + '\n';
    });

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.setAttribute('download', 'ecofriend_plantations.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setToastMsg('Plantation data exported!');
  };

  const getStatusBadgeVariant = (status: Plantation['status']) => {
    switch (status) {
      case 'Healthy': return 'success';
      case 'Needs Care': return 'warning';
      case 'Diseased': return 'destructive';
      case 'Harvested': return 'default';
      default: return 'default';
    }
  };

  const statsWithIcons = STATS.map(stat => {
    let IconComponent: React.ElementType;
    switch (stat.id) {
      case '1': IconComponent = Leaf; break;
      case '2': IconComponent = Bug; break;
      case '3': IconComponent = Lightbulb; break;
      case '4': IconComponent = Droplet; break;
      default: IconComponent = Leaf;
    }
    return { ...stat, icon: <IconComponent size={16} /> };
  });

  return (
    <>
      <AppHeader
        title="Dashboard"
        subtitle={`Good morning, ${DEMO_USER.name}`}
        actions={<Button size="sm" onClick={() => setToastMsg('Ready to add a new plantation!')}>+ New Plantation</Button>}
      />

      {/* KPI Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-6">
        {statsWithIcons.map((stat) => (
          <StatCard
            key={stat.id}
            name={stat.name}
            value={stat.value}
            change={stat.change}
            changeType={stat.changeType}
            icon={stat.icon}
            sparklineData={stat.sparklineData}
          />
        ))}
      </div>

      {/* Chart + Activity split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-zinc-900 font-bold tracking-tight">Plantation Growth Overview</CardTitle>
            <p className="text-zinc-600 text-sm">Last 12 weeks</p>
          </CardHeader>
          <CardContent>
            <BarChart
              labels={CHART_DATA.labels}
              data={CHART_DATA.weekly}
              title="Weekly Plantations"
              borderColor="hsl(var(--primary))"
              backgroundColor="hsl(var(--primary) / 0.5)"
            />
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-zinc-900 font-bold tracking-tight">Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {RECENT_ACTIVITY.map((activity, index) => (
              <div key={activity.id} className={`flex items-center gap-3 py-2 ${index < RECENT_ACTIVITY.length - 1 ? 'border-b border-zinc-100' : ''}`}>
                <Avatar className="h-8 w-8">
                  <AvatarImage src={activity.user.avatarUrl} alt={activity.user.name} />
                  <AvatarFallback>{activity.user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                </Avatar>
                <p className="text-sm text-zinc-600">
                  <span className="font-medium text-zinc-900">{activity.user.name}</span> {activity.action}
                </p>
                <span className="ml-auto text-xs text-zinc-400">{activity.time}</span>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Main data table */}
      <Card className="mt-6">
        <CardHeader className="flex flex-row items-center justify-between pb-2">
          <CardTitle className="text-zinc-900 font-bold tracking-tight">All Plantations</CardTitle>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
              <Input
                type="text"
                placeholder="Search plantations..."
                className="pl-9 pr-3 py-2 text-sm rounded-md border border-zinc-200 focus:ring-zinc-900 focus:border-zinc-900 shadow-sm"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button variant="outline" size="sm" onClick={handleExportCSV}>
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader className="bg-zinc-50">
              <TableRow>
                <TableHead className="w-[180px]">Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Check</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Growth Stage</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPlantations.slice(0, 10).map((plantation) => (
                <TableRow
                  key={plantation.id}
                  onClick={() => setSelectedRow(plantation)}
                  className={`cursor-pointer ${selectedRow?.id === plantation.id ? 'bg-zinc-100' : 'hover:bg-zinc-50'}`}
                >
                  <TableCell className="font-medium text-zinc-900">{plantation.name}</TableCell>
                  <TableCell>{plantation.type}</TableCell>
                  <TableCell>
                    <Badge variant={getStatusBadgeVariant(plantation.status)}>
                      {plantation.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{formatDate(new Date(plantation.lastCheck), { month: 'short', day: 'numeric', year: 'numeric' })}</TableCell>
                  <TableCell>{plantation.location}</TableCell>
                  <TableCell>{plantation.growthStage}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <div className="p-4 text-sm text-zinc-600 border-t border-zinc-100">
            Showing {filteredPlantations.length > 10 ? 10 : filteredPlantations.length} of {filteredPlantations.length} results
          </div>
        </CardContent>
      </Card>

      {/* Quick Actions row */}
      <div className="mt-6 flex flex-wrap gap-4">
        <Button onClick={() => setToastMsg('Preparing to add a new plant!')}>Add New Plant</Button>
        <Button onClick={() => setToastMsg('Initiating AI scan...')}>Run AI Scan</Button>
        <Button onClick={() => setToastMsg('Opening plant recommendations...')}>View Recommendations</Button>
        <Button variant="outline" onClick={() => setToastMsg('Generating detailed report...')}>Generate Report</Button>
      </div>

      {toastMsg && (
        <div className="fixed bottom-6 right-6 bg-zinc-900 text-white px-4 py-2 rounded-lg text-sm shadow-lg z-50 animate-fade-in-up">
          {toastMsg}
        </div>
      )}
    </>
  );
}