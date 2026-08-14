import React from "react";
import {
  FilterWrapper,
  FilterRow,
  Select,
  Input,
  ApplyButton,
  Label
} from "./productFilters.styled";

const ProductFilters = ({ filters, setFilters, onApply }) => {
  return (
    <FilterWrapper>

      <FilterRow>

        {/* RAM */}
        <div>
          <Label>RAM</Label>
          <Select
            value={filters.ram_gb}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, ram_gb: e.target.value }))
            }
          >
            <option value="">Select RAM</option>
            <option value="2">2 GB</option>
            <option value="4">4 GB</option>
            <option value="8">8 GB</option>
            <option value="16">16 GB</option>
            <option value="32">32 GB</option>
          </Select>
        </div>

        {/* AVAILABILITY */}
        <div>
          <Label>Availability</Label>
          <Select
            value={filters.available}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, available: e.target.value }))
            }
          >
            <option value="">Select</option>
            <option value="true">Available</option>
            <option value="false">Out of Stock</option>
          </Select>
        </div>

        {/* ETHERNET */}
        <div>
          <Label>Ethernet</Label>
          <Select
            value={filters.ethernet}
            onChange={(e) =>
              setFilters((prev) => ({ ...prev, ethernet: e.target.value }))
            }
          >
            <option value="">Select</option>
            <option value="gigabit">Gigabit</option>
            <option value="fast">10/100 Mbps</option>
            <option value="none">No Ethernet</option>
          </Select>
        </div>

        <ApplyButton onClick={onApply}>Apply</ApplyButton>
      </FilterRow>

    </FilterWrapper>
  );
};

export default ProductFilters;
