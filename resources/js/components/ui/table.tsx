import * as React from "react";
import { cn } from "cn";

type TableDensity = "compact" | "default" | "comfortable";

interface TableProps extends React.ComponentProps<"table"> {
    striped?: boolean;
    hoverable?: boolean;
    bordered?: boolean;
    density?: TableDensity;
    stickyHeader?: boolean;
    stickyFirstColumn?: boolean;
    rounded?: boolean;
}

function Table({
    className,
    striped = false,
    hoverable = true,
    bordered = false,
    density = "default",
    stickyHeader = false,
    stickyFirstColumn = false,
    rounded = false,
    children,
    ...props
}: TableProps) {
    return (
        <div
            data-slot="table-container"
            className={cn(
                "relative w-full overflow-x-auto",
                rounded && "rounded-lg",
            )}
        >
            <table
                data-slot="table"
                data-striped={striped}
                data-bordered={bordered}
                data-density={density}
                className={cn(
                    "w-full caption-bottom text-sm",

                    // Striped
                    striped && "[&_tbody_tr:nth-child(even)]:bg-muted/50",

                    // Hover
                    hoverable && "[&_tbody_tr:hover]:bg-muted/50",

                    // Borders
                    bordered && [
                        "border border-border",
                        "[&_th]:border-b [&_th]:border-r",
                        "[&_td]:border-b [&_td]:border-r",
                        "[&_tr>*:last-child]:border-r-0",
                        "[&_tbody_tr:last-child>*]:border-b-0",
                    ],

                    // Density
                    density === "compact" && [
                        "[&_th]:h-8 [&_th]:px-2",
                        "[&_td]:px-2 [&_td]:py-1",
                    ],

                    density === "comfortable" && [
                        "[&_th]:h-12 [&_th]:px-4",
                        "[&_td]:px-4 [&_td]:py-3",
                    ],

                    // Sticky header
                    stickyHeader &&
                        "[&_thead_th]:sticky [&_thead_th]:top-0 [&_thead_th]:z-20 [&_thead_th]:bg-background",

                    // Sticky first column
                    stickyFirstColumn && [
                        "[&_tr>*:first-child]:sticky",
                        "[&_tr>*:first-child]:left-0",
                        "[&_tr>*:first-child]:z-10",
                        "[&_tr>*:first-child]:bg-background",
                    ],

                    // Rounded
                    rounded && "overflow-hidden",

                    className,
                )}
                {...props}
            >
                {children}
            </table>
        </div>
    );
}

function TableHeader({ className, ...props }: React.ComponentProps<"thead">) {
    return (
        <thead
            data-slot="table-header"
            className={cn("[&_tr]:border-b", className)}
            {...props}
        />
    );
}

function TableBody({ className, ...props }: React.ComponentProps<"tbody">) {
    return (
        <tbody
            data-slot="table-body"
            className={cn("[&_tr:last-child]:border-0", className)}
            {...props}
        />
    );
}

function TableFooter({ className, ...props }: React.ComponentProps<"tfoot">) {
    return (
        <tfoot
            data-slot="table-footer"
            className={cn(
                "border-t bg-muted/50 font-medium [&>tr]:last:border-b-0",
                className,
            )}
            {...props}
        />
    );
}

function TableRow({ className, ...props }: React.ComponentProps<"tr">) {
    return (
        <tr
            data-slot="table-row"
            className={cn(
                "border-b transition-colors has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted",
                className,
            )}
            {...props}
        />
    );
}

function TableHead({ className, ...props }: React.ComponentProps<"th">) {
    return (
        <th
            data-slot="table-head"
            className={cn(
                "h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
                className,
            )}
            {...props}
        />
    );
}

function TableCell({ className, ...props }: React.ComponentProps<"td">) {
    return (
        <td
            data-slot="table-cell"
            className={cn(
                "p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]",
                className,
            )}
            {...props}
        />
    );
}

function TableCaption({
    className,
    ...props
}: React.ComponentProps<"caption">) {
    return (
        <caption
            data-slot="table-caption"
            className={cn("mt-4 text-sm text-muted-foreground", className)}
            {...props}
        />
    );
}

export {
    Table,
    TableHeader,
    TableBody,
    TableFooter,
    TableHead,
    TableRow,
    TableCell,
    TableCaption,
};

export type { TableDensity, TableProps };
