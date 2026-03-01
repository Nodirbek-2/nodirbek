import React, { useState } from 'react';
import { Button, Cascader, Drawer, Form, Input, Table, Tag } from 'antd';
import type { TableProps } from 'antd';
import type { Iinvertory } from '../../shared/constants/InvertarData';
import InvertarData from '../../shared/constants/InvertarData';

import { Icons } from '../../shared/constants/icon/icons';
import SearchSide from '../../shared/components/search';
import AddNew from '../../shared/components/addNew';




type ColumnsType<T extends object> = TableProps<T>['columns'];
type TablePagination<T extends object> = NonNullable<Exclude<TableProps<T>['pagination'], boolean>>;
type TablePaginationPlacement<T extends object> = NonNullable<
    TablePagination<T>['placement']
>[number];



const columns: ColumnsType<Iinvertory> = [
    {
        title: 'Product Type',
        dataIndex: 'type',
        key: 'type',
    },
    {
        title: 'Product Name',
        dataIndex: 'name',
        key: 'name',
    },
    {
        title: 'Supplier',
        dataIndex: 'supplier',
        key: 'supplier',
    },
    {
        title: 'Stocks',
        key: 'stocks',
        dataIndex: 'stocks',
    },
    {
        title: 'Status',
        key: 'status',
        dataIndex: 'status',
        render: (status: string) => (
            <Tag color={status === 'AVAILABLE' ? '#369B46' : 'volcano'}>
                {status}
            </Tag>
        )
    },
];



const InvertoryPage: React.FC = () => {
    const [bottom] = useState<TablePaginationPlacement<Iinvertory>>('bottomEnd');
    const [open, setOpen] = useState(false)
    const unique = Array.from(new Set(InvertarData.map(item => item.type)))
    return (
        <>
            <div className='flex items-center justify-between mb-4'>
                <div className='flex align-center justify-between'>
                    <SearchSide />
                    <AddNew />
                </div>
                <div className='flex items-center justify-end'>
                    <button onClick={() => setOpen(true)} className='flex gap-[10px] text-white rounded-3xl px-[29px] bg-[#343743] py-[10px]  transition-all duration-300 ease-in-out
            hover:bg-[#5D5F69]
            hover:text-white
              '><Icons.STOCKIcon />STOCK IN</button>
                </div>
            </div>
            <div >
                <div className='max-w-[1040px]  w-full'>
                    <Table<Iinvertory>

                        columns={columns}
                        pagination={{ placement: [bottom] }}
                        dataSource={InvertarData}
                        rowKey='id'
                        childrenColumnName="unused_children"
                    />
                </div>

            </div>

            <Drawer open={open} onClose={() => setOpen(false)} className='text-white'>
                <div>
                    <h1 className='mb-[32px]'>STOCK IN</h1>
                    <div>
                        <Form
                            layout='vertical'
                        >

                            <Form.Item label="Product Type" className='text-white'>

                                <Cascader
                                    options={unique.map((type) => ({
                                        value: type,
                                        label: type,
                                        children: InvertarData
                                            .filter(item => item.type === type)
                                            .map(item => ({
                                                value: item.id,
                                                label: item.name,
                                            })),
                                    }))}

                                />

                            </Form.Item>
                            <Form.Item label="Quantity" className='text-white'>
                                <Input
                                    placeholder='Quantity'
                                />
                            </Form.Item>
                        </Form>
                        <Button type="text">Cancel</Button>
                        <Button>Save</Button>
                    </div>
                </div>
            </Drawer>
        </>
    );
};

export default InvertoryPage;