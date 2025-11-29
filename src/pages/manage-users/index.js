import React from 'react'
import { IoMdPersonAdd } from 'react-icons/io'
import DashboardLayout from '@/components/Layouts/DashboardLayout'
import AddShopUserModal from '@/components/AllModel/AddShopUserModal'
import Head from 'next/head'
const manageUsersPage = () => {
    return (
        <>
            <Head>
                <title>
                    Manage Users and Permissions - Admin Dashboard for BuyTiq
                    Store
                </title>
                <meta property="og:site_name" content="BuyTiq" />
                <meta
                    name="google-site-verification"
                    content="WjLWyjryf6y_7lzImaVsvu4CF7xc-qDidzIKD47dmVo"
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://www.buytiq.com/manage-shop"
                />
                <link
                    rel="canonical"
                    href="https://www.buytiq.com/manage-shop"
                />
                <meta
                    name="description"
                    content="Easily manage users and permissions for your BuyTiq store. Add, update, or remove users and assign roles like shop owner to customize access rights and enhance collaboration."
                />
                <meta
                    property="og:description"
                    content="Easily manage users and permissions for your BuyTiq store. Add, update, or remove users and assign roles like shop owner to customize access rights and enhance collaboration."
                />
                <meta
                    property="og:title"
                    content=" Manage Users and Permissions - Admin Dashboard for BuyTiq Store"
                />
                <meta property="og:image" content="/assets/img/meta/1.jpg" />
                <meta property="image" content="/assets/img/meta/1.jpg" />
                <meta
                    name="keywords"
                    content="manage users, BuyTiq user permissions, store user management, eCommerce user roles, admin dashboard, user permissions, add shop user, remove shop user"
                />
                <meta name="robots" content="index, follow" />
                <link rel="icon" type="image/png" href="/favicon.png" />
            </Head>
            <div className="dashboard-content-wrapper">
                <div className="manage-user-wrapper ">
                    <div className="reports-header d-flex align-items-center justify-content-between gap-3">
                        <h3 className="reports-header-title">
                            Manage Users & Permissions
                        </h3>
                        <AddShopUserModal />
                    </div>
                    <ul className="manage-user-body">
                        <li className="manage-user-item">
                            <div className="manage-user-left">
                                <div className="manage-user-img">
                                    <img
                                        src="/assets/images/dashboard/profile.jpeg"
                                        alt=""
                                    />
                                </div>

                                <div className="manage-user-content">
                                    <h4>Unnamed User (You)</h4>
                                    <span>monoj93roy@gmail.com</span>
                                </div>
                                <div className="manage-user-btn">
                                    <button>Shop Owner</button>
                                </div>
                            </div>
                            <div className="manage-user-right">
                                <button className="custom-btn-alt" disabled>
                                    Remove
                                </button>
                            </div>
                        </li>
                    </ul>
                </div>
            </div>
        </>
    )
}
manageUsersPage.layout = DashboardLayout

export default manageUsersPage
