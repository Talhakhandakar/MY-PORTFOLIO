"use client"
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
    LayoutDashboard,
    FileText,
    Briefcase,
    Menu,
    Lock
} from "lucide-react";
import {
    Sheet,
    SheetContent,
    SheetTrigger,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { usePathname } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

const SidebarContent = () => (
    <div className="flex flex-col h-full">
        <div className="p-6 border-b border-gray-100">
            <Link href="/admin" className="flex items-center gap-2">
                <div className="w-8 h-8 bg-teal-600 rounded-lg flex items-center justify-center text-white font-bold">
                    A
                </div>
                <span className="text-xl font-bold tracking-tight text-gray-900">Admin Portal</span>
            </Link>
        </div>

        <nav className="flex-1 p-4 space-y-1">
            <Link
                href="/admin"
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
            >
                <LayoutDashboard className="w-4 h-4 text-gray-500" />
                Dashboard
            </Link>
            <Link
                href="/admin/posts"
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
            >
                <FileText className="w-4 h-4 text-gray-500" />
                Manage Posts
            </Link>
            <Link
                href="/admin/works"
                className="flex items-center gap-3 px-3 py-2 text-sm font-medium text-gray-700 rounded-lg hover:bg-gray-100 transition-colors"
            >
                <Briefcase className="w-4 h-4 text-gray-500" />
                Manage Works
            </Link>
        </nav>
    </div>
);

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [mounted, setMounted] = React.useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const pathname = usePathname();

    React.useEffect(() => {
        setMounted(true);
    }, []);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === "1234") {
            setIsAuthenticated(true);
            setError("");
        } else {
            setError("Incorrect password");
        }
    };

    if (!mounted) {
        return <div className="min-h-screen bg-gray-50" />;
    }

    if (!isAuthenticated) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
                <Card className="w-full max-w-md border-gray-200 shadow-xl">
                    <CardHeader className="text-center pb-2">
                        <div className="mx-auto w-12 h-12 bg-teal-100 text-teal-600 rounded-full flex items-center justify-center mb-4">
                            <Lock className="w-6 h-6" />
                        </div>
                        <CardTitle className="text-2xl font-bold text-gray-900">Admin Portal</CardTitle>
                        <CardDescription>
                            Enter your password to continue
                        </CardDescription>
                    </CardHeader>
                    <form onSubmit={handleLogin}>
                        <CardContent className="space-y-4 pt-4">
                            <div className="space-y-2">
                                <Label htmlFor="password">Password</Label>
                                <Input
                                    id="password"
                                    type="password"
                                    placeholder="••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className={`h-11 ${error ? "border-red-500 ring-red-500/20" : "border-gray-200"}`}
                                    autoFocus
                                />
                                {error && <p className="text-xs font-medium text-red-500">{error}</p>}
                            </div>
                        </CardContent>
                        <CardFooter className="pt-4 pb-8">
                            <Button type="submit" className="w-full h-11 bg-teal-600 hover:bg-teal-700 text-white font-semibold transition-all shadow-md hover:shadow-lg active:scale-[0.98]">
                                Access Dashboard
                            </Button>
                        </CardFooter>
                    </form>
                </Card>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen bg-gray-50">
            {/* Desktop Sidebar */}
            <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col sticky top-0 h-screen">
                <SidebarContent />
            </aside>

            {/* Main Content */}
            <main className="flex-1 flex flex-col min-h-screen overflow-hidden">
                <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 md:px-8">
                    <div className="flex items-center gap-4">
                        {/* Mobile Menu Trigger */}
                        <div className="md:hidden">
                            <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
                                <SheetTrigger asChild>
                                    <Button variant="ghost" size="icon" className="-ml-2 text-gray-600">
                                        <Menu className="w-5 h-5" />
                                        <span className="sr-only">Toggle menu</span>
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side="left" className="p-0 w-64 border-r-0">
                                    <SheetHeader className="sr-only">
                                        <SheetTitle>Navigation Menu</SheetTitle>
                                    </SheetHeader>
                                    <div onClick={() => setIsMobileMenuOpen(false)} className="h-full">
                                        <SidebarContent />
                                    </div>
                                </SheetContent>
                            </Sheet>
                        </div>
                        <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">System Overview</h2>
                    </div>
                    <div className="flex items-center gap-4">
                        <Link href="/" className="text-sm font-medium text-teal-600 hover:text-teal-700 transition-colors">
                            View Site
                        </Link>
                        <Button
                            variant="ghost"
                            size="sm"
                            className="text-gray-500 hover:text-red-600 text-xs font-medium"
                            onClick={() => setIsAuthenticated(false)}
                        >
                            Logout
                        </Button>
                    </div>
                </header>
                <section className="flex-1 overflow-y-auto p-4 md:p-8">
                    {children}
                </section>
            </main>
        </div>
    );
}

