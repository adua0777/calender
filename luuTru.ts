@import "tailwindcss";

@theme {
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
}

@layer base {
  body {
    @apply bg-[#0f0f14] text-white antialiased;
  }
}

/* FullCalendar Custom Styling */
.fc {
  @apply font-sans;
  --fc-border-color: rgba(255, 255, 255, 0.05);
  --fc-button-bg-color: #7c3aed;
  --fc-button-border-color: transparent;
  --fc-button-hover-bg-color: #a78bfa;
  --fc-button-active-bg-color: #6d28d9;
  --fc-today-bg-color: rgba(124, 58, 237, 0.1);
  --fc-page-bg-color: transparent;
  --fc-neutral-bg-color: rgba(255, 255, 255, 0.02);
  --fc-list-event-hover-bg-color: rgba(255, 255, 255, 0.05);
}

.fc .fc-toolbar-title {
  @apply text-lg font-bold text-white;
}

.fc .fc-button {
  @apply rounded-lg px-4 py-2 text-sm font-semibold transition-all shadow-none outline-none ring-0;
}

.fc .fc-button-primary:not(:disabled):active, 
.fc .fc-button-primary:not(:disabled).fc-button-active {
  @apply bg-violet-700 border-transparent shadow-none;
}

.fc .fc-col-header-cell {
  @apply py-3 text-xs font-bold uppercase tracking-wider text-gray-500 bg-transparent;
}

.fc .fc-daygrid-day-number {
  @apply p-2 text-sm text-gray-400;
}

.fc .fc-daygrid-day.fc-day-today .fc-daygrid-day-number {
  @apply text-violet-400 font-bold;
}

.fc .fc-event {
  @apply rounded-md border-none px-2 py-0.5 text-xs font-medium shadow-sm cursor-pointer transition-transform hover:scale-[1.02];
}

.fc-theme-standard td, .fc-theme-standard th {
  @apply border-white/5;
}

.fc-theme-standard .fc-scrollgrid {
  @apply border-white/5;
}

.fc .fc-daygrid-more-link {
  @apply text-violet-400 font-semibold text-xs;
}

/* Custom Scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  @apply bg-transparent;
}

::-webkit-scrollbar-thumb {
  @apply bg-white/10 rounded-full hover:bg-white/20 transition-colors;
}
