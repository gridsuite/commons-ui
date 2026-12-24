/**
 * Copyright (c) 2023, RTE (http://www.rte-france.com)
 * This Source Code Form is subject to the terms of the Mozilla Public
 * License, v. 2.0. If a copy of the MPL was not distributed with this
 * file, You can obtain one at http://mozilla.org/MPL/2.0/.
 */

import { forwardRef, useCallback, useEffect, useImperativeHandle, useMemo, useState } from 'react';
import { type FieldValues, useFieldArray, type UseFieldArrayReturn } from 'react-hook-form';
import { Alert, Box, Stack, useTheme } from '@mui/material';
import type {
    ColDef,
    ColGroupDef,
    ColumnState,
    GridReadyEvent,
    RowDataUpdatedEvent,
    RowDragCancelEvent,
    RowDragEndEvent,
    RowDragLeaveEvent,
    RowDragMoveEvent,
    SortChangedEvent,
    ValueSetterParams,
} from 'ag-grid-community';
import { BottomTableButtons } from './BottomTableButtons';
import { type CsvProps, findRowIndexByUuid } from './agGridTable-utils';
import { FieldConstants, hasNonEmptyRows } from '../../../utils';
import { CustomAGGrid, type CustomAGGridProps } from '../customAGGrid';
import { useCustomFormContext } from '../../ui';
import { ErrorInput } from '../../ui/reactHookForm/errorManagement/ErrorInput';
import { FieldErrorAlert } from '../../ui/reactHookForm/errorManagement/FieldErrorAlert';

const getDropIndicatorPosition = ({ overNode, y }: RowDragMoveEvent | RowDragEndEvent) => {
    if (!overNode) {
        return null;
    }

    const overNodeTop = overNode.rowTop ?? 0;
    const overNodeHeight = overNode.rowHeight ?? 0;
    const overNodeMiddle = overNodeTop + overNodeHeight / 2;
    return y < overNodeMiddle ? 'above' : 'below';
};

const makeColumnReadOnly = (columnDef: ColDef | ColGroupDef): ColDef | ColGroupDef => {
    if ('children' in columnDef) {
        return { ...columnDef, children: columnDef.children.map(makeColumnReadOnly) };
    }

    return { ...columnDef, editable: false, rowDrag: false };
};

const style = (customProps: any) => ({
    grid: (theme: any) => ({
        flexGrow: 1,
        minHeight: 0,

        // overrides the default computed max height for ag grid default selector editor to make it more usable
        // can be removed if a custom selector editor is implemented
        '& .ag-select-list': {
            maxHeight: '300px !important',
        },
        '& .ag-cell': {
            boxShadow: 'none',
        },
        '& .ag-cell-edit-wrapper': {
            height: 'inherit',
        },
        '& .ag-row-hover': {
            cursor: 'text',
        },
        '& .ag-overlay-loading-center': {
            border: 'none',
            boxShadow: 'none',
        },
        // Color the checkbox (checked & indeterminate) grey instead of AG Grid's default accent (blue).
        '& .ag-checkbox-input-wrapper.ag-checked::after, & .ag-checkbox-input-wrapper.ag-indeterminate::after': {
            color: `${theme.palette.text.secondary}`,
        },
        '& .Mui-focused .MuiOutlinedInput-root': {
            // borders moves row height
            outline: 'var(--ag-borders-input) var(--ag-input-focus-border-color)',
            outlineOffset: '-1px',
            backgroundColor: theme.agGridBackground.color,
        },
        // The selection column carries the row-drag handle on each row (see selectionColumnDef).
        // Nudge the row checkbox slightly to the right, and align the header "select all" checkbox.
        '& .ag-selection-checkbox': {
            marginLeft: '6px',
        },
        '& .ag-header-select-all': {
            marginLeft: '33px',
        },
        ...customProps,
    }),
});

export type CustomAgGridTableProps = Required<Pick<CustomAGGridProps, 'columnDefs'>> &
    Pick<
        CustomAGGridProps,
        | 'defaultColDef'
        | 'pagination'
        | 'paginationPageSize'
        | 'alwaysShowVerticalScroll'
        | 'stopEditingWhenCellsLoseFocus'
        | 'rowSelection'
        | 'rowDragText'
        | 'overrideLocales'
        | 'loading'
        | 'rowClassRules'
        | 'onGridReady'
    > & {
        name: string;
        makeDefaultRowData: any;
        csvProps?: CsvProps;
        cssProps?: unknown;
        fileErrorMessage?: string;
        fileWarningMessage?: string;
    };

export const CustomAgGridTable = forwardRef<UseFieldArrayReturn<FieldValues, string>, Readonly<CustomAgGridTableProps>>(
    function CustomAgGridTableComponent(
        {
            name,
            makeDefaultRowData,
            csvProps,
            cssProps,
            rowSelection,
            stopEditingWhenCellsLoseFocus = true,
            fileErrorMessage,
            fileWarningMessage,
            ...props
        },
        ref
    ) {
        // FIXME: right type => Theme -->  not defined there ( gridStudy and gridExplore definition not the same )
        const theme: any = useTheme();
        const [gridApi, setGridApi] = useState<any>(null);
        const [selectedRows, setSelectedRows] = useState<FieldValues[]>([]);
        const [newRowAdded, setNewRowAdded] = useState(false);
        const [isSortApplied, setIsSortApplied] = useState(false);

        const { control, getValues, watch, subscribe, clearErrors, isReadOnly } = useCustomFormContext();
        const useFieldArrayOutput = useFieldArray({
            control,
            name,
        });
        const { append, remove, update, swap, move } = useFieldArrayOutput;

        useImperativeHandle(ref, () => useFieldArrayOutput, [useFieldArrayOutput]);

        const rowData = watch(name);

        const hasTableData = hasNonEmptyRows(rowData);

        const isFirstSelected = Boolean(
            rowData?.length && gridApi?.api.getRowNode(rowData[0][FieldConstants.AG_GRID_ROW_UUID])?.isSelected()
        );

        const isLastSelected = Boolean(
            rowData?.length &&
            gridApi?.api.getRowNode(rowData[rowData.length - 1][FieldConstants.AG_GRID_ROW_UUID])?.isSelected()
        );

        const noRowSelected = selectedRows.length === 0;

        const getIndex = useCallback((val: any) => findRowIndexByUuid(getValues(name), val), [getValues, name]);

        const handleMoveRowUp = () => {
            selectedRows
                .map((row) => getIndex(row))
                .sort((n1, n2) => n1 - n2)
                .forEach((idx) => {
                    swap(idx, idx - 1);
                });
        };

        const handleMoveRowDown = () => {
            selectedRows
                .map((row) => getIndex(row))
                .sort((n1, n2) => n1 - n2)
                .reverse()
                .forEach((idx) => {
                    swap(idx, idx + 1);
                });
        };

        const handleDeleteRows = () => {
            if (selectedRows.length === rowData.length) {
                remove();
            } else {
                selectedRows.forEach((val) => {
                    const idx = getIndex(val);
                    remove(idx);
                });
            }
        };

        const handleAddRow = () => {
            append(makeDefaultRowData());
            setNewRowAdded(true);
        };

        const onGridReady = (params: GridReadyEvent) => {
            setGridApi(params);
            props.onGridReady?.(params);
        };

        const onRowDataUpdated = (event: RowDataUpdatedEvent) => {
            setNewRowAdded(false);
            // update due to new appended row, let's scroll
            const lastIndex = rowData.length - 1;
            event.api.paginationGoToLastPage();
            event.api.ensureIndexVisible(lastIndex, 'bottom');
        };

        // The form is the source of truth: an edited value is written to the form row, never to node.data,
        // and the grid redraws the row from the new rowData.
        const valueSetter = useCallback(
            ({ data, colDef, newValue }: ValueSetterParams) => {
                const rowIndex = getIndex(data);
                if (isReadOnly || rowIndex === -1 || !colDef.field) {
                    return false;
                }
                update(rowIndex, { ...getValues(`${name}.${rowIndex}`), [colDef.field]: newValue });
                // Editing a cell clears any field-level error set on the table (e.g. a CSV import
                // validation error), so the user can recover and submit after correcting a value.
                // TODO remove when yup will be set up for tabular form
                clearErrors(name);
                // node.data is left untouched: the grid is updated later, when the new rowData is rendered
                return false;
            },
            [getIndex, update, getValues, clearErrors, isReadOnly, name]
        );

        const columnDefs = useMemo(
            () => (isReadOnly ? props.columnDefs?.map(makeColumnReadOnly) : props.columnDefs),
            [isReadOnly, props.columnDefs]
        );

        const defaultColDef = useMemo(
            () => ({ valueSetter, ...props.defaultColDef }),
            [valueSetter, props.defaultColDef]
        );

        // Cells holding form inputs, and callers using setValue, write a single field of a row:
        // the rowData array is unchanged, so the row has to be redrawn here.
        useEffect(() => {
            const api = gridApi?.api;
            if (!api) {
                return undefined;
            }
            const rowPrefix = `${name}.`;
            return subscribe({
                name,
                formState: { values: true },
                callback: ({ name: changedFieldPath }) => {
                    // only row fields: whole-array changes are already managed through rowData
                    if (!changedFieldPath?.startsWith(rowPrefix)) {
                        return;
                    }
                    const rowIndex = changedFieldPath.slice(rowPrefix.length).split('.')[0];
                    const formRow = getValues(`${name}.${rowIndex}`);
                    if (formRow && api.getRowNode(formRow[FieldConstants.AG_GRID_ROW_UUID])) {
                        api.applyTransaction({ update: [formRow] });
                    }
                },
            });
        }, [gridApi, subscribe, getValues, name]);

        const onSortChanged = useCallback((event: SortChangedEvent) => {
            const isAnycolumnhasSort = event.api.getColumnState().some((col: ColumnState) => col.sort);
            setIsSortApplied(isAnycolumnhasSort);
        }, []);

        // While dragging the row, the setRowDropPositionIndicator API method is called
        // to display the projected row drop location using a horizontal line indicator.
        // from https://www.ag-grid.com/react-data-grid/row-dragging-unmanaged/#example-events
        const onRowDragMove = useCallback((event: RowDragMoveEvent) => {
            const { api, overNode } = event;
            const dropIndicatorPosition = getDropIndicatorPosition(event);

            if (!overNode || !dropIndicatorPosition) {
                api.setRowDropPositionIndicator(null);
                return;
            }

            api.setRowDropPositionIndicator({
                row: overNode,
                dropIndicatorPosition,
            });
        }, []);

        const onRowDragEnd = useCallback(
            (event: RowDragEndEvent) => {
                const { api, node, overNode } = event;
                api.setRowDropPositionIndicator(null);

                const dropIndicatorPosition = getDropIndicatorPosition(event);
                if (!overNode || !dropIndicatorPosition) {
                    return;
                }

                const rowIndex = getIndex(node.data);
                const overIndex = getIndex(overNode.data);

                if (rowIndex === -1 || overIndex === -1 || rowIndex === overIndex) {
                    return;
                }

                const insertionIndex = dropIndicatorPosition === 'above' ? overIndex : overIndex + 1;
                const targetIndex = rowIndex < insertionIndex ? insertionIndex - 1 : insertionIndex;

                if (rowIndex !== targetIndex) {
                    move(rowIndex, targetIndex);
                }
            },
            [getIndex, move]
        );

        const clearRowDropPositionIndicator = useCallback(({ api }: RowDragLeaveEvent | RowDragCancelEvent) => {
            api.setRowDropPositionIndicator(null);
        }, []);

        return (
            <>
                <Stack spacing={1} sx={{ mb: 1, '&:empty': { display: 'none' } }}>
                    {fileErrorMessage && <Alert severity="error">{fileErrorMessage}</Alert>}
                    {fileWarningMessage && <Alert severity="warning">{fileWarningMessage}</Alert>}
                    <ErrorInput name={name} InputField={FieldErrorAlert} />
                </Stack>
                <Box className={theme.aggrid.theme} sx={style(cssProps).grid}>
                    <CustomAGGrid
                        rowData={rowData}
                        cacheOverflowSize={10}
                        rowSelection={!isReadOnly ? (rowSelection ?? { mode: 'multiRow' }) : undefined}
                        selectionColumnDef={{ rowDrag: !isReadOnly, width: 80, pinned: 'left' }}
                        onRowDragMove={onRowDragMove}
                        onRowDragEnd={onRowDragEnd}
                        onRowDragLeave={clearRowDropPositionIndicator}
                        onRowDragCancel={clearRowDropPositionIndicator}
                        detailRowAutoHeight
                        onSelectionChanged={(event) => {
                            setSelectedRows(event.api.getSelectedRows());
                        }}
                        onRowDataUpdated={newRowAdded ? onRowDataUpdated : undefined}
                        onSortChanged={onSortChanged}
                        getRowId={(row) => row.data[FieldConstants.AG_GRID_ROW_UUID]}
                        suppressFieldDotNotation
                        stopEditingWhenCellsLoseFocus={stopEditingWhenCellsLoseFocus}
                        theme="legacy"
                        {...props}
                        onGridReady={onGridReady}
                        columnDefs={columnDefs}
                        defaultColDef={defaultColDef}
                    />
                </Box>
                <BottomTableButtons
                    handleAddRow={handleAddRow}
                    handleDeleteRows={handleDeleteRows}
                    handleMoveRowDown={handleMoveRowDown}
                    handleMoveRowUp={handleMoveRowUp}
                    disableUp={noRowSelected || isFirstSelected || isSortApplied}
                    disableDown={noRowSelected || isLastSelected || isSortApplied}
                    disableDelete={noRowSelected}
                    csvProps={csvProps && { ...csvProps, hasTableData }}
                />
            </>
        );
    }
);
