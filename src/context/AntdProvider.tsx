import { ConfigProvider } from "antd";
import type { FC, ReactNode } from "react";

interface AntdConfigProviderProps {
    children: ReactNode;
}

const AntdProvider: FC<AntdConfigProviderProps> = ({ children }) => {
    return (
        <ConfigProvider
            theme={{
                token: { colorPrimary: "#343734", borderRadius: 8 },
                components: {
                    Button: {
                        paddingInline: 30,
                        paddingBlock: 10,
                        borderRadius: 20,
                        defaultBg: "#343734",

                    },
                    Checkbox: {
                        colorBorder: "#7c6fd6",
                        colorPrimaryHover: "#9988ee"
                    },
                    Table: {

                        colorBgContainer: "#343743",
                        headerBg: "transparent",
                        headerColor: "#ffffff",
                        colorText: "#ffffff",
                        borderColor: "transparent",
                        headerSplitColor: "transparent",
                        rowHoverBg: "#5d626e",

                    },
                    Pagination: {
                        colorText: "#ffffff",
                        itemActiveBg: "#e8a0f0",
                        itemBg: "transparent",

                    },
                    Drawer: {
                        colorBgElevated: "#343743",
                        colorText: "#ffffff",
                        colorTextHeading: "#ffffff"
                    },
                    Form: {
                        labelColor: "#ffffff",
                        colorBgContainer: "#343743",
                    },
                    Cascader: {
                        colorBgContainer: "#343743",
                        colorText: "#ffffff",
                        colorTextPlaceholder: "#343743",
                        colorBorder: "#4a4e5a"
                    },
                    Select: {
                        colorBgElevated: "#343743",
                        colorText: "#ffffff",
                        optionSelectedBg: "#4a4e5a",
                    },
                    Input: {
                        colorBgContainer: "#343743",
                        colorText: "#ffffff",
                    }

                },
            }}
        >
            {children}
        </ConfigProvider >
    );
};

export default AntdProvider;
