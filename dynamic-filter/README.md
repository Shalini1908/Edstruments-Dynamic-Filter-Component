Dynamic Filter UI – React + TypeScript

## Overview

This project implements a configurable dynamic filtering system that allows users to build multiple filters over structured employee data. The filtering behavior is driven entirely by configuration and applied using AND logic across all filters.

## Features

Add and remove multiple filter conditions dynamically

Supports text, number, date, boolean, single-select, and multi-select fields

Operator options adapt automatically based on the selected field type

Nested field filtering supported using dot notation (e.g., address.city)

Case-insensitive matching for text-based filters

Real-time table updates as filters change

Clear separation between UI components, configuration, and filtering logic

## Design Decisions

Filtering logic is isolated in a pure utility function (applyFilters)

Field configuration controls available operators and input types

Empty or incomplete filters are safely ignored

Boolean filters use explicit true/false selection

Nested object access is handled via a reusable helper function

## Assumptions

All filters are combined using AND logic

OR logic is intentionally not implemented

Data is local and static (no API or persistence layer)

Filtering is performed entirely on the client side

## Folder Structure

src/

components/

filters/

table/

config/

data/

filtering/

types/

## How to Run

npm install
npm run dev