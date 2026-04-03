"use client";

import React from "react";
import { Work } from "../../data/works";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue
} from "@/components/ui/select";
import { ImagePlus } from "lucide-react";

interface WorkFormProps {
    initialData?: Work;
    onSave: (data: Work) => void;
    onCancel: () => void;
    title: string;
}

export default function WorkForm({ initialData, onSave, onCancel, title }: WorkFormProps) {
    const [formData, setFormData] = React.useState<Work>(
        initialData || {
            id: Math.random().toString(36).substr(2, 9),
            title: "",
            year: new Date().getFullYear().toString(),
            category: "",
            description: "",
            image: ""
        }
    );

    return (
        <Card className="max-w-4xl border-gray-100 shadow-sm">
            <CardHeader>
                <CardTitle className="text-2xl font-bold">{title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="title">Project Title</Label>
                        <Input
                            id="title"
                            placeholder="e.g. Designing Dashboards"
                            value={formData.title}
                            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="year">Year</Label>
                        <Input
                            id="year"
                            placeholder="e.g. 2024"
                            value={formData.year}
                            onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                        />
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <Label htmlFor="category">Category</Label>
                        <Select
                            value={formData.category}
                            onValueChange={(value) => setFormData({ ...formData, category: value })}
                        >
                            <SelectTrigger id="category">
                                <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Dashboard">Dashboard</SelectItem>
                                <SelectItem value="Illustration">Illustration</SelectItem>
                                <SelectItem value="Typography">Typography</SelectItem>
                                <SelectItem value="Web Design">Web Design</SelectItem>
                                <SelectItem value="Brand Identity">Brand Identity</SelectItem>
                                <SelectItem value="Mobile App">Mobile App</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="image">Image URL</Label>
                        <div className="flex gap-2">
                            <Input
                                id="image"
                                placeholder="https://example.com/image.jpg"
                                value={formData.image}
                                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                            />
                            <Button variant="outline" className="shrink-0 bg-gray-50">
                                <ImagePlus className="w-4 h-4" />
                            </Button>
                        </div>
                    </div>
                </div>

                {formData.image && (
                    <div className="p-2 border border-dashed border-gray-200 rounded-2xl bg-gray-50">
                        <img src={formData.image} alt="Preview" className="w-full h-48 object-cover rounded-xl" />
                    </div>
                )}

                <div className="space-y-2">
                    <Label htmlFor="description">Project Description</Label>
                    <Textarea
                        id="description"
                        placeholder="Describe the project goal, process and results..."
                        className="h-32"
                        value={formData.description}
                        onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    />
                </div>
            </CardContent>
            <CardFooter className="flex gap-4 border-t border-gray-50 pt-6">
                <Button
                    className="bg-teal-600 hover:bg-teal-700 text-white flex-1"
                    onClick={() => onSave(formData)}
                >
                    Save Project
                </Button>
                <Button
                    variant="outline"
                    className="flex-1"
                    onClick={onCancel}
                >
                    Cancel
                </Button>
            </CardFooter>
        </Card>
    );
}
