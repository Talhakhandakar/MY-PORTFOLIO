"use client";

import React from "react";
import Link from "next/link";
import { Plus, Search, MoreHorizontal, Edit, Trash2, ExternalLink } from "lucide-react";
import { worksData, Work } from "../../data/works";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow
} from "@/components/ui/table";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function WorksAdminPage() {
    const [searchTerm, setSearchTerm] = React.useState("");

    const filteredWorks = worksData.filter(work =>
        work.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        work.category.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Portfolio Works</h1>
                    <p className="text-gray-500 mt-1">Manage your design cases, illustrations, and web projects.</p>
                </div>
                <Link href="/admin/works/new">
                    <Button className="bg-teal-600 hover:bg-teal-700 text-white flex items-center gap-2">
                        <Plus className="w-4 h-4" /> Add New Work
                    </Button>
                </Link>
            </div>

            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-gray-50 flex items-center gap-4">
                    <div className="relative flex-1 max-w-sm">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                            placeholder="Search works..."
                            className="pl-10 bg-gray-50 border-transparent focus:bg-white transition-colors"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                <Table>
                    <TableHeader className="bg-gray-50/50">
                        <TableRow>
                            <TableHead className="w-[100px]">Preview</TableHead>
                            <TableHead className="w-[300px]">Title</TableHead>
                            <TableHead>Year</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredWorks.map((work) => (
                            <TableRow key={work.id} className="hover:bg-gray-50/50 transition-colors">
                                <TableCell>
                                    <img src={work.image} alt={work.title} className="w-12 h-12 rounded-lg object-cover border border-gray-200" />
                                </TableCell>
                                <TableCell className="font-medium">
                                    <div className="flex flex-col">
                                        <span>{work.title}</span>
                                        <span className="text-xs text-gray-400 font-normal truncate max-w-[200px]">{work.description}</span>
                                    </div>
                                </TableCell>
                                <TableCell className="text-gray-500 text-sm">{work.year}</TableCell>
                                <TableCell>
                                    <span className="text-[10px] font-bold uppercase tracking-wider bg-teal-50 text-teal-700 px-2 py-0.5 rounded-full">
                                        {work.category}
                                    </span>
                                </TableCell>
                                <TableCell className="text-right">
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <Button variant="ghost" className="h-8 w-8 p-0">
                                                <MoreHorizontal className="h-4 w-4" />
                                            </Button>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent align="end" className="w-44 p-1.5 bg-white border-slate-100 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.1)] rounded-xl animate-in fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2">
                                            <DropdownMenuLabel className="px-2.5 py-2 text-[10px] font-semibold text-slate-400 uppercase tracking-widest">Workspace Actions</DropdownMenuLabel>
                                            <DropdownMenuItem asChild className="flex items-center gap-2.5 px-2.5 py-2 cursor-pointer rounded-lg transition-colors hover:bg-slate-50 text-slate-700 hover:text-slate-900">
                                                <Link href={`/admin/works/${work.id}`} className="flex items-center gap-2.5 w-full">
                                                    <Edit className="w-4 h-4 text-slate-400" />
                                                    <span className="text-[13px] font-medium tracking-tight">Edit details</span>
                                                </Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem asChild className="flex items-center gap-2.5 px-2.5 py-2 cursor-pointer rounded-lg transition-colors hover:bg-slate-50 text-slate-700 hover:text-slate-900">
                                                <Link href={`/works`} className="flex items-center gap-2.5 w-full">
                                                    <ExternalLink className="w-4 h-4 text-slate-400" />
                                                    <span className="text-[13px] font-medium tracking-tight">View live site</span>
                                                </Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuSeparator className="my-1.5 bg-slate-100/80 mx-1" />
                                            <DropdownMenuItem
                                                className="flex items-center gap-2.5 px-2.5 py-2 text-rose-600 cursor-pointer rounded-lg transition-colors hover:bg-rose-50/50"
                                                onClick={() => {
                                                    if (confirm("Are you sure you want to remove this work?")) {
                                                        alert("Work removed successfully! (Mocked)");
                                                    }
                                                }}
                                            >
                                                <Trash2 className="w-4 h-4 text-rose-500" />
                                                <span className="text-[13px] font-medium tracking-tight">Remove work</span>
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>

                {filteredWorks.length === 0 && (
                    <div className="py-20 flex flex-col items-center justify-center text-gray-400 gap-4">
                        <Search className="w-12 h-12 opacity-20" />
                        <p>No works found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
