'use client';

import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { campaignCategories, campaignRegions } from '@/lib/data';
import { Search } from 'lucide-react';

export function SearchAndFilter() {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      <div className="relative flex-grow">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
        <Input placeholder="Search campaigns..." className="pl-10 h-12" />
      </div>
      <Select>
        <SelectTrigger className="w-full md:w-[200px] h-12">
          <SelectValue placeholder="All Categories" />
        </SelectTrigger>
        <SelectContent>
          {campaignCategories.map((category) => (
            <SelectItem key={category} value={category.toLowerCase()}>
              {category}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <Select>
        <SelectTrigger className="w-full md:w-[200px] h-12">
          <SelectValue placeholder="All Regions" />
        </SelectTrigger>
        <SelectContent>
          {campaignRegions.map((region) => (
            <SelectItem key={region} value={region.toLowerCase()}>
              {region}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
