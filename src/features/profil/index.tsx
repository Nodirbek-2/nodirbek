import { Button, Form, Input, InputNumber } from "antd";
import type { FC } from "react";


const ProfilSide: FC = () => {
    return <>
        <div className="bg-[#272A30]">
            <Form
                layout="vertical"
                className='flex items-center justify-between '
            >
                <div>
                    <h1 className="text-white">USER DETAILS</h1>
                    <Form.Item label="First Name " name="FirstN" rules={[{ required: true, message: 'Please input!' }]}>
                        <Input className="max-w-[300px]" />
                    </Form.Item>
                    <Form.Item label="Last name" name="LastN" rules={[{ required: true, message: 'Please input!' }]}>
                        <Input className="max-w-[300px]" />
                    </Form.Item>
                    <Form.Item label="Email" name="Email" rules={[{ required: true, message: 'Please input!' }]}>
                        <Input type="email" className="max-w-[300px]" />
                    </Form.Item>
                    <Form.Item label="Phone Number" name="PhoneN" rules={[{ required: true, message: 'Please input!' }]}>
                        <InputNumber className="max-w-[300px] w-full" />
                    </Form.Item>
                </div>
                <div>
                    <h1 className="text-white">CHANGE PASSWORD</h1>
                    <Form.Item label="Current Password" name="CurrentP" rules={[{ required: true, message: 'Please input!' }]}>
                        <Input.Password className="max-w-[300px]" />
                    </Form.Item>
                    <Form.Item label="New Password" name="NewP" rules={[{ required: true, message: 'Please input!' }]}>
                        <Input.Password className="max-w-[300px]" />
                    </Form.Item>
                    <Form.Item label="Confirm Password" name="ConfirmP" rules={[{ required: true, message: 'Please input!' }]}>
                        <Input.Password className="max-w-[300px]" />
                    </Form.Item>
                </div>
            </Form>
            <div className="flex items-center justify-end gap-[10px]">
                <Button type="text">Cancel</Button>
                <Button type="primary">Save</Button>
            </div>
        </div>
    </>
}
export default ProfilSide;