import React, { useState } from 'react';
import { UnApproveUsersTable } from './UnApproveUsers';
import ApprovedUsersTable from './ApproveUsers';
import BulkUserUploadExcel from '../../components/BulkUserUploadExcel'; // import your upload component

export const ManageUsers = () => {
  const [activeTab, setActiveTab] = useState('pending');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'pending':
        return (
          <div className="p-6 bg-base-100 rounded-box shadow-lg min-h-[500px]">
            <UnApproveUsersTable />
          </div>
        );
      case 'approved':
        return (
          <div className="p-6 bg-base-100 rounded-box shadow-lg min-h-[500px]">
            <ApprovedUsersTable />
          </div>
        );
      case 'upload':
        return (
          <div className="p-6 bg-base-100 rounded-box shadow-lg min-h-[500px] ">
            <BulkUserUploadExcel />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto p-4 text-base-content min-h-[calc(100vh-64px)]">
      <h2 className="text-4xl font-bold mb-8 text-center text-primary">User Management</h2>

      <div className="flex justify-center mb-8">
        <ul className="menu bg-base-200 lg:menu-horizontal rounded-box shadow-md">
          <li>
            <a
              className={activeTab === 'pending' ? 'menu-active' : ''}
              onClick={() => setActiveTab('pending')}
            >
              <span className="material-symbols-outlined text-xl">hourglass_empty</span>
              Pending Users
              <span className="badge badge-xs badge-warning">NEW</span>
            </a>
          </li>
          <li>
            <a
              className={activeTab === 'approved' ? 'menu-active' : ''}
              onClick={() => setActiveTab('approved')}
            >
              <span className="material-symbols-outlined text-xl">check_circle</span>
              Approved Users
            </a>
          </li>
          <li>
            <a
              className={activeTab === 'upload' ? 'menu-active' : ''}
              onClick={() => setActiveTab('upload')}
            >
              <span className="material-symbols-outlined text-xl">upload_file</span>
              Bulk Upload
            </a>
          </li>
        </ul>
      </div>

      <div className="mt-4">
        {renderTabContent()}
      </div>
    </div>
  );
};
