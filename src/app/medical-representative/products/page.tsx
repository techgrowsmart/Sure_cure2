"use client";

import { useState } from "react";
import { useMedicalRepItems } from "@/lib/medical-representative/use-items";
import type { MedicalRepProduct } from "@/types";
import { Package, Star, TrendingUp } from "lucide-react";
import Button from "@/components/shared/Button";
import PageHeader from "@/components/shared/PageHeader";
import Panel from "@/components/shared/Panel";
import SearchBar from "@/components/shared/SearchBar";
import FilterChip from "@/components/shared/FilterChip";

export default function MedicalRepProductsPage() {
  const products = useMedicalRepItems<MedicalRepProduct>("PRODUCT");
  const [activeFilter, setActiveFilter] = useState("all");
  const [query, setQuery] = useState("");
  
  const filters = ["all", ...new Set(products.map(product => product.category))];

  const statusFiltered = activeFilter === "all"
    ? products
    : products.filter(p => p.category === activeFilter);
  const filteredProducts = statusFiltered.filter(product => `${product.name} ${product.category} ${product.keyUse}`.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="p-6">
      <PageHeader
        title="Product Portfolio"
        description="Comprehensive directory of medical solutions and pharmaceutical offerings"
      />

      <div className="mb-6">
        <SearchBar navigateOnSubmit={false} value={query} onChange={event => setQuery(event.target.value)} placeholder="Search products by name, category, or therapeutic use..." />
      </div>

      <div className="mb-6 flex items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <FilterChip
              key={filter}
              active={activeFilter === filter}
              size="md"
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </FilterChip>
          ))}
        </div>
        <div className="text-[13px] text-[#68645C]">
          Portfolio Size: <strong>{products.length} SKUs</strong>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProducts.map((product) => (
          <Panel key={product.id} padding="none" className="overflow-hidden hover:shadow-md hover:border-[#173F38] transition-all group h-full flex flex-col">
            <div className="p-5 flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 bg-[#DCE9E6] rounded-[12px] flex items-center justify-center border border-[#173F38]/10 group-hover:bg-[#173F38] transition-colors duration-300">
                  <Package className="w-[24px] h-[24px] text-[#173F38] group-hover:text-white transition-colors duration-300" />
                </div>
                <span className="text-[10px] font-bold bg-[#F8F7F3] text-[#68645C] px-2 py-1 rounded uppercase border border-[#E9E4DA]">
                  {product.category}
                </span>
              </div>
              
              <h3 className="font-bold text-[#141716] text-[17px] mb-1.5 group-hover:text-[#173F38] transition-colors">{product.name}</h3>
              <p className="text-[13px] text-[#57544E] leading-relaxed mb-5">{product.keyUse}</p>
              
              <div className="space-y-4">
                <div>
                  <p className="text-[11px] font-bold text-[#68645C] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                    <Star className="w-[12px] h-[12px]" />
                    Target Specialists
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {product.targetSpecialties.map((specialty) => (
                      <span key={specialty} className="px-2 py-0.5 bg-[#F8F7F3] text-[#173F38] rounded text-[11px] font-medium border border-[#E9E4DA]">
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="px-5 py-4 bg-[#F8F7F3] border-t border-[#E9E4DA] flex items-center justify-between">
              <div>
                <p className="text-[18px] font-bold text-[#173F38] flex items-center gap-1.5">
                  <TrendingUp className="w-[16px] h-[16px] text-[#065F46]" />
                  {product.discussionCount}
                </p>
                <p className="text-[10px] text-[#68645C] font-bold uppercase tracking-wider">Presentations</p>
              </div>
            </div>
          </Panel>
        ))}
      </div>
    </div>
  );
}
