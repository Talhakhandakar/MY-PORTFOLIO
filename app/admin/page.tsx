import React from "react";
import {
    FileText,
    Briefcase,
    ArrowUpRight,
    TrendingUp,
    Eye,
    Clock
} from "lucide-react";
import { blogPosts } from "../data/blog";
import { worksData } from "../data/works";

export default function AdminDashboard() {
    const stats = [
        {
            title: "Total Posts",
            value: blogPosts.length,
            icon: <FileText className="w-5 h-5 text-blue-600" />,
            change: "+2 this month",
            color: "blue"
        },
        {
            title: "Total Works",
            value: worksData.length,
            icon: <Briefcase className="w-5 h-5 text-teal-600" />,
            change: "+1 this month",
            color: "teal"
        },
        {
            title: "Total Views",
            value: "2,453",
            icon: <Eye className="w-5 h-5 text-purple-600" />,
            change: "+12% from last week",
            color: "purple"
        },
        {
            title: "Avg. Read Time",
            value: "4.5m",
            icon: <Clock className="w-5 h-5 text-orange-600" />,
            change: "-5% from last month",
            color: "orange"
        }
    ];

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Welcome back, Admin!</h1>
                <p className="text-gray-500 mt-1">Here's what's happening with your portfolio today.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <div key={index} className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                        <div className="flex items-center justify-between mb-4">
                            <div className={`p-2 rounded-xl bg-${stat.color}-50`}>
                                {stat.icon}
                            </div>
                            <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-lg flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" />
                                {stat.change}
                            </span>
                        </div>
                        <p className="text-sm font-medium text-gray-500">{stat.title}</p>
                        <p className="text-3xl font-bold text-gray-900 mt-1">{stat.value}</p>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-900">Recent Posts</h3>
                        <button className="text-sm font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1">
                            View All <ArrowUpRight className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="space-y-4">
                        {blogPosts.slice(0, 3).map((post, i) => (
                            <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                                <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400 font-bold">
                                    {post.title.charAt(0)}
                                </div>
                                <div className="flex-1 overflow-hidden">
                                    <h4 className="font-semibold text-gray-900 truncate">{post.title}</h4>
                                    <p className="text-xs text-gray-500">{post.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-bold text-gray-900">Recent Works</h3>
                        <button className="text-sm font-semibold text-teal-600 hover:text-teal-700 flex items-center gap-1">
                            View All <ArrowUpRight className="w-4 h-4" />
                        </button>
                    </div>
                    <div className="space-y-4">
                        {worksData.slice(0, 3).map((work, i) => (
                            <div key={i} className="flex items-center gap-4 p-3 rounded-xl hover:bg-gray-50 transition-colors border border-transparent hover:border-gray-100">
                                <img src={work.image} alt={work.title} className="w-12 h-12 rounded-lg object-cover" />
                                <div className="flex-1 overflow-hidden">
                                    <h4 className="font-semibold text-gray-900 truncate">{work.title}</h4>
                                    <p className="text-xs text-gray-500">{work.category}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
