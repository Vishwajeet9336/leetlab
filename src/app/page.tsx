import AppLayout from '@/components/AppLayout';
import ProblemsHeader from '@/app/problems-list/components/ProblemsHeader';
import ProblemsFilters from '@/app/problems-list/components/ProblemsFilters';
import ProblemsTable from '@/app/problems-list/components/ProblemsTable';
import UserStatsSidebar from '@/app/problems-list/components/UserStatsSidebar';
import ContestBanner from '@/app/problems-list/components/ContestBanner';

export default function ProblemsListPage() {
  return (
    <AppLayout>
      <div className="max-w-screen-2xl mx-auto px-4 lg:px-8 xl:px-10 py-6">
        <ContestBanner />
        <div className="flex gap-6 mt-4">
          {/* Main content */}
          <div className="flex-1 min-w-0">
            <ProblemsHeader />
            <ProblemsFilters />
            <ProblemsTable />
          </div>
          {/* Sidebar */}
          <aside className="hidden xl:block w-72 flex-shrink-0">
            <UserStatsSidebar />
          </aside>
        </div>
      </div>
    </AppLayout>
  );
}