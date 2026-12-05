# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: db\opencart-customer-e2e.spec.ts >> OpenCart customer UI, admin, and MySQL workflow @master @sanity @end-to-end @db
- Location: tests\db\opencart-customer-e2e.spec.ts:19:1

# Error details

```
Error: locator.isChecked: Error: strict mode violation: locator('input[name="status"]') resolved to 2 elements:
    1) <input value="0" type="hidden" name="status"/> aka locator('input[name="status"]').first()
    2) <input checked value="1" name="status" type="checkbox" id="input-status" class="form-check-input"/> aka locator('#input-status')

Call log:
  - waiting for locator('input[name="status"]')

```

# Page snapshot

```yaml
- generic [ref=f6e2]:
  - banner [ref=f6e3]:
    - generic [ref=f6e4]:
      - link [ref=f6e5] [cursor=pointer]:
        - /url: http://localhost/opencart/admin/index.php?route=common/dashboard&user_token=41f690ff0c53e67b7aeb6ac6a5c97bc7
        - img "OpenCart" [ref=f6e6]
      - list [ref=f6e7]:
        - listitem [ref=f6e8]:
          - link [ref=f6e9] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=f6e11]:
          - link [ref=f6e12] [cursor=pointer]:
            - /url: en-gb
            - img "English" [ref=f6e13]
        - listitem [ref=f6e14]:
          - link [ref=f6e15] [cursor=pointer]:
            - /url: "#"
            - img "John Doe" [ref=f6e16]
            - generic [ref=f6e17]: John Doe
        - listitem [ref=f6e19]:
          - link "Logout" [ref=f6e20] [cursor=pointer]:
            - /url: http://localhost/opencart/admin/index.php?route=common/logout&user_token=41f690ff0c53e67b7aeb6ac6a5c97bc7
  - navigation [ref=f6e22]:
    - generic [ref=f6e23]: Navigation
    - list [ref=f6e25]:
      - listitem [ref=f6e26]:
        - link "Dashboard" [ref=f6e27] [cursor=pointer]:
          - /url: http://localhost/opencart/admin/index.php?route=common/dashboard&user_token=41f690ff0c53e67b7aeb6ac6a5c97bc7
      - listitem [ref=f6e29]:
        - link "Catalog " [ref=f6e30] [cursor=pointer]:
          - /url: "#collapse-1"
        - text:                 
      - listitem [ref=f6e32]:
        - link "CMS " [ref=f6e33] [cursor=pointer]:
          - /url: "#collapse-2"
        - text:    
      - listitem [ref=f6e35]:
        - link "Extensions " [ref=f6e36] [cursor=pointer]:
          - /url: "#collapse-3"
        - text:       
      - listitem [ref=f6e38]:
        - link "Design " [ref=f6e39] [cursor=pointer]:
          - /url: "#collapse-4"
        - text:     
      - listitem [ref=f6e41]:
        - link "Sales " [ref=f6e42] [cursor=pointer]:
          - /url: "#collapse-5"
        - text:   
      - listitem [ref=f6e44]:
        - link "Customers " [ref=f6e45] [cursor=pointer]:
          - /url: "#collapse-6"
        - text:     
      - listitem [ref=f6e47]:
        - link "Marketing " [ref=f6e48] [cursor=pointer]:
          - /url: "#collapse-7"
        - text:    
      - listitem [ref=f6e50]:
        - link "System " [ref=f6e51] [cursor=pointer]:
          - /url: "#collapse-8"
        - text:                                   
      - listitem [ref=f6e53]:
        - link "Reports " [ref=f6e54] [cursor=pointer]:
          - /url: "#collapse-9"
        - text:   
    - list [ref=f6e57]:
      - listitem [ref=f6e58]:
        - generic [ref=f6e59]:
          - text: Orders Completed
          - generic [ref=f6e60]: 0%
        - generic [ref=f6e61]:
          - progressbar:
            - generic: 0%
      - listitem [ref=f6e62]:
        - generic [ref=f6e63]:
          - text: Orders Processing
          - generic [ref=f6e64]: 0%
        - generic [ref=f6e65]:
          - progressbar:
            - generic: 0%
      - listitem [ref=f6e66]:
        - generic [ref=f6e67]:
          - text: Other Statuses
          - generic [ref=f6e68]: 0%
        - generic [ref=f6e69]:
          - progressbar:
            - generic: 0%
  - generic [ref=f6e70]:
    - generic [ref=f6e72]:
      - generic [ref=f6e73]:
        - link "Orders" [ref=f6e74] [cursor=pointer]:
          - /url: http://localhost/opencart/admin/index.php?route=sale/order&user_token=41f690ff0c53e67b7aeb6ac6a5c97bc7&filter_customer_id=17
        - button "Save" [ref=f6e76] [cursor=pointer]
        - link "Back" [ref=f6e78] [cursor=pointer]:
          - /url: http://localhost/opencart/admin/index.php?route=customer/customer&user_token=41f690ff0c53e67b7aeb6ac6a5c97bc7&filter_email=opencart_1796228414366_wilburn8%40example.com
      - heading "Customers" [level=1] [ref=f6e80]
      - list [ref=f6e81]:
        - listitem [ref=f6e82]:
          - link "Home" [ref=f6e83] [cursor=pointer]:
            - /url: http://localhost/opencart/admin/index.php?route=common/dashboard&user_token=41f690ff0c53e67b7aeb6ac6a5c97bc7
        - listitem [ref=f6e84]:
          - text: 
          - link "Customers" [ref=f6e85] [cursor=pointer]:
            - /url: http://localhost/opencart/admin/index.php?route=customer/customer&user_token=41f690ff0c53e67b7aeb6ac6a5c97bc7&filter_email=opencart_1796228414366_wilburn8%40example.com
    - generic [ref=f6e87]:
      - generic [ref=f6e88]: Edit Customer
      - generic [ref=f6e90]:
        - tablist [ref=f6e91]:
          - tab "General" [selected] [ref=f6e92] [cursor=pointer]
          - tab "Addresses" [ref=f6e93] [cursor=pointer]
          - tab "Payment Methods" [ref=f6e94] [cursor=pointer]
          - tab "History" [ref=f6e95] [cursor=pointer]
          - tab "Transactions" [ref=f6e96] [cursor=pointer]
          - tab "Reward Points" [ref=f6e97] [cursor=pointer]
          - tab "IP Addresses" [ref=f6e98] [cursor=pointer]
          - tab "Authorize" [ref=f6e99] [cursor=pointer]
        - tabpanel [ref=f6e101]:
          - generic [ref=f6e102]:
            - group "Customer Details" [ref=f6e103]:
              - generic [ref=f6e105]:
                - generic [ref=f6e106]: Store
                - combobox "Store" [ref=f6e108]:
                  - option "Default" [selected]
              - generic [ref=f6e109]:
                - generic [ref=f6e110]: Language
                - combobox "Language" [ref=f6e112]:
                  - option "English" [selected]
              - generic [ref=f6e113]:
                - generic [ref=f6e114]: Customer Group
                - combobox "Customer Group" [ref=f6e116]:
                  - option "Default" [selected]
                  - option "Retail"
                  - option "Wholesale"
              - generic [ref=f6e117]:
                - generic [ref=f6e118]: "* First Name"
                - textbox "* First Name" [ref=f6e120]:
                  - /placeholder: First Name
                  - text: Moses
              - generic [ref=f6e121]:
                - generic [ref=f6e122]: "* Last Name"
                - textbox "* Last Name" [ref=f6e124]:
                  - /placeholder: Last Name
                  - text: Labadie
              - generic [ref=f6e125]:
                - generic [ref=f6e126]: "* E-Mail"
                - textbox "* E-Mail" [ref=f6e128]:
                  - /placeholder: E-Mail
                  - text: opencart_1796228414366_wilburn8@example.com
              - generic [ref=f6e129]:
                - generic [ref=f6e130]: Telephone
                - textbox "Telephone" [ref=f6e132]
            - group "Password" [ref=f6e133]:
              - generic [ref=f6e135]:
                - generic [ref=f6e136]: "* Password"
                - textbox "* Password" [ref=f6e138]:
                  - /placeholder: Password
              - generic [ref=f6e139]:
                - generic [ref=f6e140]: "* Confirm"
                - textbox "* Confirm" [ref=f6e142]:
                  - /placeholder: Confirm
            - group "Other" [ref=f6e143]:
              - generic [ref=f6e145]:
                - generic [ref=f6e146]: Newsletter
                - checkbox [ref=f6e149]
              - generic [ref=f6e150]:
                - generic [ref=f6e151]: Status
                - checkbox [checked] [ref=f6e154]
              - generic [ref=f6e155]:
                - generic [ref=f6e156]: Safe
                - generic [ref=f6e157]:
                  - checkbox [ref=f6e159]
                  - generic [ref=f6e160]: Set to true to avoid this customer from being caught by the anti-fraud system
              - generic [ref=f6e161]:
                - generic [ref=f6e162]: Commenter
                - generic [ref=f6e163]:
                  - checkbox [ref=f6e165]
                  - generic [ref=f6e166]: Set to true to allow customer from being caught by the anti-spam system
  - contentinfo [ref=f6e167]:
    - link "OpenCart" [ref=f6e168] [cursor=pointer]:
      - /url: https://www.opencart.com
    - text: © 2009-2026 All Rights Reserved.Version 4.1.0.4
```

# Test source

```ts
  1  | import { Page, Locator } from '@playwright/test';
  2  | 
  3  | export class AdminCustomerPage {
  4  |     private readonly page: Page;
  5  |     private readonly emailFilter: Locator;
  6  |     private readonly filterButton: Locator;
  7  | 
  8  |     constructor(page: Page) {
  9  |         this.page = page;
  10 |         this.emailFilter = page.getByRole('textbox', { name: 'E-Mail' });
  11 |         this.filterButton = page.getByRole('button', { name: 'Filter' });
  12 |     }
  13 | 
  14 |     /** Filter the customer list using the generated email address. */
  15 |     async searchByEmail(email: string): Promise<void> {
  16 |         await this.emailFilter.fill(email);
  17 |         await this.filterButton.click();
  18 |     }
  19 | 
  20 |     /** Verify the customer row and open its edit page. */
  21 |     async openCustomer(email: string): Promise<void> {
  22 |         const row = this.page.getByRole('row').filter({ hasText: email });
  23 |         await row.waitFor({ state: 'visible' });
  24 |         await row.getByRole('link', { name: 'Edit' }).click();
  25 |     }
  26 | 
  27 |     /** Verify customer details and enabled status in the edit form. */
  28 |     async verifyCustomer(firstName: string, lastName: string, email: string): Promise<boolean> {
  29 |         const firstNameValue = await this.page.getByRole('textbox', { name: '* First Name' }).inputValue();
  30 |         const lastNameValue = await this.page.getByRole('textbox', { name: '* Last Name' }).inputValue();
  31 |         const emailValue = await this.page.getByRole('textbox', { name: '* E-Mail' }).inputValue();
> 32 |         const statusChecked = await this.page.locator('input[name="status"]').isChecked();
     |                                                                               ^ Error: locator.isChecked: Error: strict mode violation: locator('input[name="status"]') resolved to 2 elements:
  33 | 
  34 |         return firstNameValue === firstName
  35 |             && lastNameValue === lastName
  36 |             && emailValue === email
  37 |             && statusChecked;
  38 |     }
  39 | }
  40 | 
```