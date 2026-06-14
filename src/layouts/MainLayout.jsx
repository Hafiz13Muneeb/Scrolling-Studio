import Sidebar from '../components/Sidebar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex-1">
        <main className="p-5">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
export default MainLayout;