// --- IMPORT ---
import { useState } from 'react';
import { Mail, Lock, Search, MessageSquare, AlertCircle, CheckCircle2, Users, Shield } from 'lucide-react';

import { TextField, PasswordField, SearchField, AreaField, SelectField, ComboField } from '../fields';
import { PanelContainer } from '../containers';

// --- CONFIGURATION ---
const SHOWCASE = {
    grid: 'grid grid-cols-1 lg:grid-cols-2 gap-6',
    group: 'flex flex-col gap-4',
    fullSpan: 'lg:col-span-2'
};

// --- COMPONENT ---
const FieldShowcase = ({
    className = '',
    ...props
}) => {
    // STATE
    const [textValue, setTextValue] = useState('');
    const [passwordValue, setPasswordValue] = useState('');
    const [searchValue, setSearchValue] = useState('');
    const [areaValue, setAreaValue] = useState('');
    const [invalidValue, setInvalidValue] = useState('bad-email@');
    const [selectValue, setSelectValue] = useState('');
    const [comboValues, setComboValues] = useState([]);

    // LOGIC
    const selectItems = [
        { value: 'design', label: 'Design Team' },
        { value: 'engineering', label: 'Engineering Team' },
        { value: 'marketing', label: 'Marketing Team' }
    ];

    const comboItems = {
        permissions: {
            title: 'Permissions',
            options: [
                { value: 'read', label: 'Read Only' },
                { value: 'write', label: 'Read & Write' }
            ]
        },
        roles: {
            title: 'Roles',
            options: [
                { value: 'admin', label: 'Administrator' },
                { value: 'editor', label: 'Content Editor' }
            ]
        },
        departments: {
            title: 'Departments',
            options: [
                { value: 'hr', label: 'Human Resources' },
                { value: 'finance', label: 'Finance' },
                { value: 'it', label: 'IT Support' }
            ]
        },
        locations: {
            title: 'Locations',
            options: [
                { value: 'na', label: 'North America' },
                { value: 'eu', label: 'Europe' },
                { value: 'asia', label: 'Asia Pacific' }
            ]
        }
    };

    // HANDLER
    const handleTextChange = (event) => {
        setTextValue(event.target.value);
    };

    const handlePasswordChange = (event) => {
        setPasswordValue(event.target.value);
    };

    const handleSearchChange = (event) => {
        setSearchValue(event.target.value);
    };

    const handleAreaChange = (event) => {
        setAreaValue(event.target.value);
    };

    const handleInvalidChange = (event) => {
        setInvalidValue(event.target.value);
    };

    const handleSelectChange = (itemValue) => {
        setSelectValue(itemValue);
    };

    const handleComboChange = (itemValue) => {
        setComboValues((previousState) => {
            if (previousState.includes(itemValue)) {
                return previousState.filter((value) => value !== itemValue);
            }
            return [...previousState, itemValue];
        });
    };

    // STYLE
    const computedClassName = `${SHOWCASE.grid} ${className}`.trim();

    // RENDER
    return (
        <div className={computedClassName} {...props}>
            <PanelContainer
                title="Standard Fields"
                description="Default implementations of single-line fields."
            >
                <div className={SHOWCASE.group}>
                    <TextField
                        label="Email Address"
                        leadingIcon={<Mail />}
                        value={textValue}
                        placeholder="Enter your email"
                        onChange={handleTextChange}
                        helperText="We'll never share your email."
                    />

                    <PasswordField
                        label="Password"
                        leadingIcon={<Lock />}
                        value={passwordValue}
                        placeholder="Enter your password"
                        onChange={handlePasswordChange}
                        helperText="Must be at least 8 characters."
                    />

                    <SearchField
                        label="Global Search"
                        leadingIcon={<Search />}
                        value={searchValue}
                        placeholder="Search for anything..."
                        onChange={handleSearchChange}
                    />
                </div>
            </PanelContainer>

            <PanelContainer
                title="Text Area & States"
                description="Multi-line fields and validation status examples."
            >
                <div className={SHOWCASE.group}>
                    <AreaField
                        label="Feedback"
                        leadingIcon={<MessageSquare />}
                        value={areaValue}
                        placeholder="Tell us what you think..."
                        onChange={handleAreaChange}
                        helperText="Your feedback helps us improve."
                    />

                    <TextField
                        label="Invalid Field Example"
                        leadingIcon={<AlertCircle />}
                        value={invalidValue}
                        onChange={handleInvalidChange}
                        isInvalid={true}
                        invalidText="Please enter a valid email address."
                    />

                    <TextField
                        label="Disabled Field Example"
                        leadingIcon={<CheckCircle2 />}
                        value="read.only@example.com"
                        isDisabled={true}
                        helperText="You cannot edit this field."
                    />
                </div>
            </PanelContainer>

            <PanelContainer
                title="Selection Fields"
                description="Dropdowns and complex selection components."
                className={SHOWCASE.fullSpan}
            >
                <div className={SHOWCASE.grid}>
                    <SelectField
                        label="Assign Team"
                        leadingIcon={<Users />}
                        placeholder="Select a team..."
                        items={selectItems}
                        value={selectValue}
                        onSelect={handleSelectChange}
                        helperText="The team responsible for this task."
                    />

                    <ComboField
                        label="Access Level"
                        leadingIcon={<Shield />}
                        placeholder="Select access level..."
                        items={comboItems}
                        values={comboValues}
                        onSelect={handleComboChange}
                        helperText="Horizontal expanding category selection."
                    />
                </div>
            </PanelContainer>
        </div>
    );
};

// --- EXPORT ---
export default FieldShowcase;
