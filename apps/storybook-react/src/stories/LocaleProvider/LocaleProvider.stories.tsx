import React from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import {
	AtlLocaleProvider,
	exampleMessagesPtBr,
} from "@atlas/LocaleProvider";
import { AtlField } from "@atlas/Field";
import { AtlTextInput } from "@atlas/TextInput";
import { AtlMessage } from "@atlas/Message";
import { AtlMenu, AtlMenuItem } from "@atlas/Menu";

const meta = {
	title: "Components/LocaleProvider",
	component: AtlLocaleProvider,
	tags: ["!autodocs"],
	args: {
		locale: "pt-BR",
		dir: "ltr",
	},
	argTypes: {
		dir: {
			control: "inline-radio",
			options: ["ltr", "rtl"],
		},
	},
} satisfies Meta<typeof AtlLocaleProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const PortugueseBr: Story = {
	render: (args) => (
		<AtlLocaleProvider {...args} messages={exampleMessagesPtBr}>
			<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
				<AtlField label="Nome completo" optional>
					{({ fieldId }) => (
						<AtlTextInput
							id={fieldId}
							clearable
							defaultValue="Maria da Silva"
						/>
					)}
				</AtlField>

				<AtlMessage
					kind="info"
					allowUserDismiss
					title="Alterações salvas"
					subtitle="Passe o mouse no botão de fechar para ver a tooltip localizada."
				/>

				<AtlMenu>
					<AtlMenuItem label="Notificações" badgeNumber={120} />
				</AtlMenu>
			</div>
		</AtlLocaleProvider>
	),
};

export const RightToLeft: Story = {
	render: () => (
		<AtlLocaleProvider
			locale="ar"
			dir="rtl"
			messages={{
				common: { close: "إغلاق" },
				alert: { dismiss: "إغلاق" },
				textInput: { clear: "مسح" },
				label: { optional: "(اختياري)" },
			}}
		>
			<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
				<AtlField label="الاسم الكامل" optional>
					{({ fieldId }) => (
						<AtlTextInput id={fieldId} clearable defaultValue="أحمد" />
					)}
				</AtlField>

				<AtlMessage
					kind="success"
					allowUserDismiss
					title="تم الحفظ"
					subtitle="تم تحديث الإعدادات بنجاح."
				/>
			</div>
		</AtlLocaleProvider>
	),
};
