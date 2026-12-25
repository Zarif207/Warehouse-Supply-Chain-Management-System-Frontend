export type TDraftOption = { name: string; about: string };
export type TDraftScreen = {
  id: string;
  name: string;
  purpose: string;
  // Inside design-reference/draft.
  folder: string;
  hasPhone: boolean;
  options: TDraftOption[];
};
export type TDraftModule = {
  id: string;
  name: string;
  // The folders in openspec/changes that already plan this module.
  plans: string[];
  screens: TDraftScreen[];
};

// Taken from design-reference/draft: every screen, grouped the way it will be planned and built.
export const draftModules: TDraftModule[] = [
  {
    id: "frame",
    name: "Shared layout",
    plans: ["integrate-session-and-company"],
    screens: [
      {
        id: "SHELL-0",
        name: "App shell",
        purpose:
          "Choose the one frame that every signed-in page lives in: menu, workspace switcher, search, warehouse filter, notifications and profile.",
        folder: "_shell/00-app-shell",
        hasPhone: false,
        options: [
          {
            name: "White sidebar, grouped menu",
            about:
              "A white 248 px sidebar with folding groups (Buying, Selling, Stock, Company), the workspace switcher on top, the trial card at the bottom, and a slim top bar with search and warehouse. Closest to the sidebar already designed in `docs/design`.",
          },
          {
            name: "Dark rail and a section panel",
            about:
              "Six areas live in a dark icon rail; the panel beside it lists the pages of the chosen area. Two small steps instead of one long menu.",
          },
          {
            name: "Menu across the top",
            about:
              "No sidebar. The areas sit in the top bar and open as menus, so tables get the full 1,240 px width.",
          },
          {
            name: "Page as a sheet",
            about:
              "The menu lies on the grey background with every page visible and nothing folded; the work area is one raised white sheet.",
          },
          {
            name: "Dark sidebar, one flat list",
            about:
              "The dark dotted surface of the home page hero becomes the sidebar. One flat list, pink counts, no groups to open.",
          },
          {
            name: "Icon rail and a waiting list",
            about:
              "The menu shrinks to icons, and the space it frees holds a fixed right column with the decisions waiting for this person.",
          },
          {
            name: "Dark command bar",
            about:
              "Company, warehouse and search sit in one dark bar across the top. A narrow grouped menu stays underneath, with the main action at its foot.",
          },
          {
            name: "Floating dock",
            about:
              "The page is empty of chrome. A dark dock floats at the bottom with the five areas and search, the same pattern as a phone.",
          },
        ],
      },
      {
        id: "SHELL-1",
        name: "Data table",
        purpose:
          "Choose how lists look across the product. Orders, invoices, stock, shops and people all use the same pattern.",
        folder: "_shell/01-data-table",
        hasPhone: false,
        options: [
          {
            name: "Card table with chips",
            about:
              "Status chips above, search and filters inside the card, 56 px rows with a small progress bar for goods received.",
          },
          {
            name: "Full-width dense table",
            about:
              "Tabs instead of chips and no card: the table touches both edges with 46 px rows, so eleven orders fit without scrolling.",
          },
          {
            name: "Grouped by what happens next",
            about:
              "Orders sit under Needs a decision, On the way and Finished, each with its own total. No status filter is needed.",
          },
          {
            name: "List with a preview",
            about:
              "A narrow list on the left and the chosen order open on the right. Moving down the list never leaves the page.",
          },
          {
            name: "Select and act together",
            about:
              "Tick boxes and a dark action bar that appears on selection, for people who approve or print several orders at once.",
          },
          {
            name: "Order cards",
            about:
              "Each order is a card with supplier, progress and date. Fewer on screen, easier to read from a distance or on a tablet.",
          },
        ],
      },
      {
        id: "SHELL-2",
        name: "Form",
        purpose:
          "Choose how forms are laid out: field size, grouping, where Save sits and whether the form is a page, a dialog or a panel.",
        folder: "_shell/02-form",
        hasPhone: false,
        options: [
          {
            name: "Sections in one column",
            about:
              "A 760 px column with three titled cards. Save stays at the top right. The calmest reading order.",
          },
          {
            name: "Label left, fields right",
            about:
              "Each section explains itself on the left and holds its fields on the right. A bar at the bottom always shows Save and the unsaved state.",
          },
          {
            name: "Dialog",
            about:
              "The form opens over the list and closes back to it. Best when people add one thing and carry on.",
          },
          {
            name: "Side panel",
            about:
              "A 520 px panel from the right. The list stays visible for checking names and prices while typing.",
          },
          {
            name: "Three short steps",
            about:
              "One question group at a time with larger fields, quick picks and a running summary beside it.",
          },
          {
            name: "Form with a live preview",
            about:
              "Fields on the left; on the right the product exactly as the team will see it, with its barcode label.",
          },
        ],
      },
      {
        id: "SHELL-3",
        name: "Empty, loading, error and not allowed",
        purpose: "Choose one voice for the four moments when a page has nothing to show.",
        folder: "_shell/03-states",
        hasPhone: false,
        options: [
          {
            name: "Centred and friendly",
            about:
              "One drawing or icon, one sentence and one button in the middle. Loading keeps the shape of real rows.",
          },
          {
            name: "Helpful next to the list",
            about:
              "Empty shows what is already done, error keeps the last known rows with a warning, and not allowed names the person who can help.",
          },
          {
            name: "Dark scene from the home page",
            about:
              "The dotted dark surface with the supply line. The pink stop shows where things stand.",
          },
          {
            name: "The page behind glass",
            about:
              "The real table stays faintly visible under a small card, so people learn the page before they have data.",
          },
          {
            name: "Colour panel and message",
            about:
              "A large symbol on a soft colour block with the message beside it. Pink, grey, red and purple tell the four apart at a glance.",
          },
          {
            name: "One quiet row",
            about:
              "Search, filters and column names stay in place, and the state is a single row inside the table. Nothing jumps when data arrives.",
          },
        ],
      },
    ],
  },
  {
    id: "sign-in",
    name: "Sign up and log in",
    plans: ["integrate-session-and-company"],
    screens: [
      {
        id: "CO-01",
        name: "Sign up",
        purpose: "Create a personal login so the person can start a company and its free trial.",
        folder: "01-company/01-register",
        hasPhone: false,
        options: [
          {
            name: "Form beside the yard",
            about:
              "A plain form on white; the isometric yard from the home page fills the dark side with the product promise.",
          },
          {
            name: "Card on the dotted dark",
            about:
              "One centred card. Four floating chips tell the whole business story from order to payment without a line of marketing copy.",
          },
          {
            name: "Warehouse picture and live rules",
            about:
              "The warehouse picture leads. Password rules tick off as they are met instead of a strength bar.",
          },
          {
            name: "The five steps first",
            about:
              "The left side shows what happens after this form, so the person knows how long setup takes before typing.",
          },
        ],
      },
      {
        id: "CO-02",
        name: "Verify email",
        purpose:
          "Prove that the email belongs to the person, because nobody can log in before that.",
        folder: "01-company/02-verify-email",
        hasPhone: false,
        options: [
          {
            name: "One icon, one step",
            about:
              "The address repeated in a sentence, one button to open the mailbox and a resend button that counts down. Very little to read.",
          },
          {
            name: "The address in a box",
            about:
              "The address itself is the centre of the card with Change right beside it, because a typing mistake is the usual reason nothing arrives.",
          },
          {
            name: "Live waiting",
            about:
              "A progress line shows that the page is checking and will move on alone. Three things to check sit on the picture.",
          },
          {
            name: "Shows the email to look for",
            about:
              "Draws the email as it appears in the inbox beside the five setup steps, for people who do not know what to look for.",
          },
        ],
      },
      {
        id: "CO-03",
        name: "Log in",
        purpose: "Let a known person in and send them to the right first page.",
        folder: "01-company/03-log-in",
        hasPhone: false,
        options: [
          {
            name: "Plain form beside the yard",
            about:
              "Email, password, keep me logged in. The headline can carry a line about the product or the day.",
          },
          {
            name: "With the unconfirmed email message",
            about:
              "The same short form, drawn with the most common refusal in place: the email is not confirmed yet, with Send again inside the message.",
          },
          {
            name: "Pick your name",
            about:
              "For the shared computer at a receiving desk: choose a name, then type only the password.",
          },
          {
            name: "Shows where each role lands",
            about:
              "The left side explains what each kind of person sees after logging in, so one page can serve four audiences.",
          },
        ],
      },
      {
        id: "CO-04",
        name: "Forgot password",
        purpose: "Get a link by email to choose a new password.",
        folder: "01-company/04-forgot-password",
        hasPhone: false,
        options: [
          {
            name: "One field beside the yard",
            about: "The question, the field, the button and the way back. Nothing else.",
          },
          {
            name: "Explains the privacy rule",
            about: "A centred card that says why the answer never tells whether an account exists.",
          },
          {
            name: "The answer after sending",
            about:
              "Drawn at the moment after the button: the same page turns into a three-step guide and a resend button.",
          },
          {
            name: "With help for a lost mailbox",
            about:
              "Shows the three steps on the left and, under the form, what to do when the email address itself is gone.",
          },
        ],
      },
      {
        id: "CO-05",
        name: "Reset password",
        purpose: "Choose a new password with the link from the email.",
        folder: "01-company/05-reset-password",
        hasPhone: false,
        options: [
          {
            name: "Two fields and a bar",
            about:
              "New password, the same again, and a strength bar. The dark side gives one piece of advice.",
          },
          {
            name: "One field you can read",
            about:
              "No second field: the eye shows the password instead, with its length counted. Fewer mistakes on a phone keyboard.",
          },
          {
            name: "Rules that tick, with an error",
            about:
              "Shows whose account it is and ticks each rule. Drawn while the two fields still differ.",
          },
          {
            name: "Last step of four",
            about:
              "Shows progress from email to login and warns that other devices need a new login.",
          },
        ],
      },
      {
        id: "CO-09",
        name: "Choose a workspace",
        purpose: "Choose which company to work in when one login belongs to more than one.",
        folder: "01-company/09-choose-workspace",
        hasPhone: false,
        options: [
          {
            name: "Short list",
            about:
              "One card with a row for each company. The last one used is marked, and a paused company explains itself.",
          },
          {
            name: "Greeting and big rows",
            about:
              "The dark side greets the person; the companies are large rows with role and warehouse, and Continue on the last one used.",
          },
          {
            name: "Tiles with initials",
            about:
              "Each company is a colour tile, recognisable from a distance. Starting a new company is a tile too.",
          },
          {
            name: "A menu, not a page",
            about:
              "No separate page: the last company opens at once and the switcher in the sidebar lists the others, with search.",
          },
        ],
      },
      {
        id: "CO-13",
        name: "Accept an invitation",
        purpose: "Join the company with the invited email address.",
        folder: "01-company/13-accept-invitation",
        hasPhone: false,
        options: [
          {
            name: "New person: join in one form",
            about:
              "Email is fixed, so a new person types only a name and a password. Joining follows the email confirmation.",
          },
          {
            name: "Already logged in: one button",
            about:
              "For someone who has a login and is logged in with the right address. One question, one button.",
          },
          {
            name: "Ask first, then split",
            about:
              "Shows the invitation as a small card and asks “new here, or already have a login?” before any field.",
          },
          {
            name: "Wrong account, solved in place",
            about:
              "Drawn when another person is logged in on the same computer. Says which address is needed and lets them log in here.",
          },
        ],
      },
    ],
  },
  {
    id: "setup",
    name: "Company setup",
    plans: ["integrate-session-and-company"],
    screens: [
      {
        id: "CO-06",
        name: "Create company",
        purpose: "Give the business its own private space and start its 30-day trial.",
        folder: "01-company/06-create-company",
        hasPhone: false,
        options: [
          {
            name: "One big question",
            about:
              "The whole page is the company name in very large type. Phone and address hide behind one line.",
          },
          {
            name: "With a live invoice",
            about:
              "Form on the left; on the right an invoice fills in while typing, which shows why the address is worth adding.",
          },
          {
            name: "The trial on a dark panel",
            about: "The left side lists what the 30 days include. The form stays short on white.",
          },
          {
            name: "Form and what gets made",
            about:
              "A fuller form with the web address under the name, and a list of everything the system creates in one step.",
          },
        ],
      },
      {
        id: "CO-07",
        name: "Set up the first warehouse",
        purpose: "Create the first warehouse with enough shelves to receive goods today.",
        folder: "01-company/07-first-warehouse",
        hasPhone: false,
        options: [
          {
            name: "Counts and a rack drawing",
            about:
              "Two counters make the racks grow on the right with their real shelf codes. No drawing skills needed.",
          },
          {
            name: "Draw it on the floor",
            about:
              "A floor plan where racks are placed on a grid, with the receiving and quarantine areas in place. Best when the layout matters.",
          },
          {
            name: "Pick a size",
            about:
              "Four ready sizes. One click makes the zones, racks and shelves, so most owners finish in under a minute.",
          },
          {
            name: "Ends in printed labels",
            about:
              "The same details as a three-step list, with the barcode labels for each shelf ready to print beside it.",
          },
        ],
      },
      {
        id: "CO-08",
        name: "Trial started and setup checklist",
        purpose:
          "Show that the company and trial exist, and lead the owner to the first real order.",
        folder: "01-company/08-trial-started",
        hasPhone: false,
        options: [
          {
            name: "Five-step checklist",
            about:
              "One list with one pink button on the step that comes next. The worker by the shelves gives the empty product a face.",
          },
          {
            name: "The supply line lights up",
            about:
              "The steps are stops on the line from warehouse to shop, on the dark surface of the home page. Each finished step turns white.",
          },
          {
            name: "One step at a time",
            about:
              "Only the next step is large, with a reason to do it. The trial days and limits have their own column.",
          },
          {
            name: "The real dashboard, empty",
            about:
              "Every tile of the later dashboard is already here with a zero and one button, over a faint example order list.",
          },
        ],
      },
      {
        id: "CO-17",
        name: "Opening stock and dues",
        purpose:
          "Enter what the business has and owes on its first day, so every later number is right.",
        folder: "01-company/17-opening-balances",
        hasPhone: false,
        options: [
          {
            name: "A table you type into",
            about:
              "Every product is a row of small fields. Tabs separate stock, shop dues and supplier dues. Fast with a keyboard.",
          },
          {
            name: "Shelf by shelf",
            about:
              "The rack is drawn, and tapping a shelf opens a short form that counts cartons and loose pieces. Works while walking.",
          },
          {
            name: "From a spreadsheet",
            about:
              "Upload a file, see which rows are good, fix the two that are not. For owners who already keep a list.",
          },
          {
            name: "Three lists, three totals",
            about:
              "Stock, shop dues and supplier dues side by side, so the whole starting position is on one page.",
          },
        ],
      },
    ],
  },
  {
    id: "team-access",
    name: "Team and access",
    plans: ["integrate-workspace-insights-api"],
    screens: [
      {
        id: "CO-10",
        name: "Team members",
        purpose:
          "See who has access, to which warehouse and up to what amount, and chase invitations.",
        folder: "01-company/10-team-members",
        hasPhone: false,
        options: [
          {
            name: "One table for everyone",
            about:
              "Role, warehouse, approval limit, status and last active side by side. Resend sits in the row of anyone who has not joined.",
          },
          {
            name: "By warehouse",
            about:
              "People stand under the warehouse they work in, manager first. Answers “who runs Chattogram?” without a filter.",
          },
          {
            name: "List and profile",
            about:
              "Pick a name on the left and read everything on the right: access, open tasks and cash still to hand over.",
          },
          {
            name: "Cards, with the unfinished invitations first",
            about:
              "A band at the top names the people who have not joined and resends in one click. Everyone else is a card.",
          },
        ],
      },
      {
        id: "CO-11",
        name: "Invite a team member",
        purpose: "Give a new person exactly the access they need, and send them a link.",
        folder: "01-company/11-invite-member",
        hasPhone: false,
        options: [
          {
            name: "One dialog",
            about:
              "Everything in one compact dialog over the team list. The approval limit opens only when Manager is chosen.",
          },
          {
            name: "Side panel",
            about:
              "The same fields in one narrow column with room for longer role descriptions. The team list stays in view.",
          },
          {
            name: "Four questions and the email",
            about:
              "A full page of four plain questions. The email the person will receive is written live on the right.",
          },
          {
            name: "The whole team in one table",
            about:
              "Three people in three rows with one send button, and the two roles explained below. Made for the first day.",
          },
        ],
      },
      {
        id: "CO-12",
        name: "Invitation link and resend",
        purpose:
          "Get the invitation to the person when email fails, and replace a link that has ended.",
        folder: "01-company/12-invitation-link",
        hasPhone: false,
        options: [
          {
            name: "Success dialog with the link",
            about:
              "Right after inviting: a clear success, the link with Copy, and three ways to send it. Closing means the link is gone.",
          },
          {
            name: "Dark bar above the list",
            about:
              "No dialog. The link sits in a bar over the team list, and Jamal’s new row is marked below it.",
          },
          {
            name: "A page for the invitation",
            about:
              "Link, square to scan and a small history: invited, sent, waiting. Good when the person stands next to you.",
          },
          {
            name: "Resend, with what changes",
            about:
              "Drawn for Kajol, whose link has ended. Says plainly that the old link dies before a new one is made.",
          },
        ],
      },
      {
        id: "CO-14",
        name: "Member access and roles",
        purpose: "Change a person’s role, warehouse or approval limit, or stop their access.",
        folder: "01-company/14-member-access",
        hasPhone: false,
        options: [
          {
            name: "Side panel on the team list",
            about:
              "Role, warehouse, approval limit and Stop access in one column, with the list still visible.",
          },
          {
            name: "Roles compared",
            about:
              "A table of nine abilities against three roles. The approval row is the only one with a Change button, because only that is adjustable.",
          },
          {
            name: "Page with a list of changes",
            about:
              "A roomy page that shows old and new values side by side before saving, and says what the change does not touch.",
          },
          {
            name: "Leaving, step by step",
            about:
              "The moment a person leaves: open tasks and cash are settled first, then access stops.",
          },
        ],
      },
    ],
  },
  {
    id: "settings",
    name: "Settings, plan and help",
    plans: ["integrate-workspace-insights-api"],
    screens: [
      {
        id: "CO-15",
        name: "Company settings",
        purpose: "Keep the company’s printed details right.",
        folder: "01-company/15-company-settings",
        hasPhone: false,
        options: [
          {
            name: "Label left, fields right",
            about:
              "One card with four rows that explain where each detail is used. Save sits at the top.",
          },
          {
            name: "With the next invoice",
            about:
              "Fields on the left and the invoice as it will print on the right, so a wrong phone number is noticed at once.",
          },
          {
            name: "Read first, change one",
            about:
              "A plain list of values with Change on each line and a settings menu beside it. Nobody edits by accident.",
          },
          {
            name: "Cards that say who sees it",
            about:
              "The form in one card; beside it, who sees these details, and closing the company kept apart.",
          },
        ],
      },
      {
        id: "CO-16",
        name: "Plan and trial",
        purpose: "Know how long the trial lasts, what the limits are, and choose a plan in time.",
        folder: "01-company/16-plan-and-trial",
        hasPhone: false,
        options: [
          {
            name: "Days left and two plans",
            about:
              "The countdown and today’s use on the left, two plan cards beside it. The plan that is too small says so.",
          },
          {
            name: "One clear answer",
            about:
              "A dark band names the plan that fits, with one button. The comparison below has a column for what the company uses today.",
          },
          {
            name: "After the trial ends",
            about:
              "The hardest day of this page: what is paused, what still works, what is waiting, and the way forward.",
          },
          {
            name: "The 30 days as a calendar",
            about:
              "Thirty squares make the remaining time visible, followed by what has happened and what comes next.",
          },
        ],
      },
      {
        id: "CO-18",
        name: "Help and report a problem",
        purpose: "Get unstuck, or tell the platform team what is broken and read their answer.",
        folder: "01-company/18-help",
        hasPhone: false,
        options: [
          {
            name: "Search and six topics",
            about:
              "A dark search band, six topics named like the menu, and your own reports below.",
          },
          {
            name: "Reports as conversations",
            about:
              "Reports on the left, the talk with the StockFlow team on the right. Nothing gets lost in email.",
          },
          {
            name: "Panel on the page you are on",
            about:
              "Opens over any page from the question mark. The page, company and time are added by themselves.",
          },
          {
            name: "Answers beside the form",
            about:
              "Common questions answered from the worked example, with the form always open next to them.",
          },
        ],
      },
    ],
  },
  {
    id: "warehouses",
    name: "Warehouses and shelves",
    plans: ["integrate-master-data-api", "add-warehouse-map-and-scanner"],
    screens: [
      {
        id: "WM-01",
        name: "Warehouses",
        purpose: "See every warehouse at a glance: how full it is, what it holds and who runs it.",
        folder: "02-warehouse-manager/01-warehouses",
        hasPhone: false,
        options: [
          {
            name: "Two large cards",
            about:
              "Each warehouse is a card with its fill bar, value and manager, and two doors: open it, or see the map. The next free slot is a dashed card.",
          },
          {
            name: "Totals and a table",
            about:
              "Three totals on top and one row for each warehouse. Stays readable with twenty warehouses.",
          },
          {
            name: "Small floor plans",
            about:
              "Every rack and shelf drawn as coloured lines. Shows where it is full and where goods expire before opening anything.",
          },
          {
            name: "Dark summary and rows",
            about:
              "A sentence says how much is stored and where there is room, over wide rows with coloured codes.",
          },
        ],
      },
      {
        id: "WM-02",
        name: "New warehouse",
        purpose: "Create a warehouse that can receive, store and separate goods.",
        folder: "02-warehouse-manager/02-new-warehouse",
        hasPhone: false,
        options: [
          {
            name: "Short dialog",
            about: "Four fields over the list, with RCV and Q-01 shown as part of what gets made.",
          },
          {
            name: "With a live label",
            about:
              "The code is the field that matters later, so the shelf label is drawn large while typing it.",
          },
          {
            name: "Side panel with what comes next",
            about:
              "A narrow form followed by the next two steps, so a new warehouse is not left without shelves or a manager.",
          },
          {
            name: "Start with shelves",
            about:
              "The same fields plus a choice to copy the layout of Dhaka, which saves an hour of typing.",
          },
        ],
      },
      {
        id: "WM-03",
        name: "Warehouse detail",
        purpose: "Understand one building: how full it is, what is waiting, and who works there.",
        folder: "02-warehouse-manager/03-warehouse-detail",
        hasPhone: false,
        options: [
          {
            name: "Totals, zones, special places",
            about:
              "Four totals, three zones with every shelf as a small block, and RCV and Q-01 beside them with their next action.",
          },
          {
            name: "The whole floor in numbers",
            about:
              "Every shelf is a coloured cell with its pieces. Forty-eight shelves readable without scrolling.",
          },
          {
            name: "Stock first",
            about:
              "Tabs with the product table open: on hand, reserved, available and quarantine for this building.",
          },
          {
            name: "What needs you here",
            about:
              "A dark header, then four pieces of work this building is waiting for, then the zones.",
          },
        ],
      },
      {
        id: "WM-04",
        name: "Zones, racks and shelves",
        purpose: "Give every place in the building an address, so goods can be found.",
        folder: "02-warehouse-manager/04-zones-racks-shelves",
        hasPhone: false,
        options: [
          {
            name: "Tree and form",
            about:
              "The building as a tree on the left, the chosen rack on the right. Clear about what is inside what.",
          },
          {
            name: "Placed on the floor",
            about:
              "Racks stand on a grid as in the real room. Tap a free place and the rack is made there.",
          },
          {
            name: "Rows in a table",
            about:
              "Every rack is a row and a new one is typed at the bottom. Fast for someone who adds many.",
          },
          {
            name: "Three answers",
            about:
              "Zone, racks, shelves. The rack is drawn with its codes before anything is made.",
          },
        ],
      },
      {
        id: "WM-05",
        name: "Warehouse map",
        purpose: "Find a shelf, and see where the building is full, empty or about to expire.",
        folder: "02-warehouse-manager/05-warehouse-map",
        hasPhone: false,
        options: [
          {
            name: "Plan from above",
            about:
              "Racks grouped by zone, each shelf a coloured line with its number of pieces. The chosen shelf opens beside it.",
          },
          {
            name: "Standing in front of the rack",
            about:
              "One zone at a time, seen from the front with boxes on the shelves. What a person sees when they look up from the phone.",
          },
          {
            name: "The room in three dimensions",
            about:
              "The whole building drawn as a model. Searching for mango juice lights up its shelf.",
          },
          {
            name: "How full, as a heat map",
            about:
              "Shades instead of states. Shows overloaded and empty shelves in one look, with the five fullest listed.",
          },
        ],
      },
    ],
  },
  {
    id: "products",
    name: "Products",
    plans: ["integrate-master-data-api"],
    screens: [
      {
        id: "WM-06",
        name: "Product catalog",
        purpose: "Find a product and see its price and what is free to sell.",
        folder: "02-warehouse-manager/06-products",
        hasPhone: false,
        options: [
          {
            name: "Table with categories",
            about:
              "Name, supplier, both prices and what is free. Low stock is marked at the end of the row.",
          },
          {
            name: "Picture grid",
            about: "Large pack pictures. Fast for people who know the box but not the code.",
          },
          {
            name: "Category menu and stock bars",
            about:
              "Categories on the left. Each bar has a pink line at the reorder point, so “low” is something you see.",
          },
          {
            name: "List with a preview",
            about:
              "The list stays while the chosen product opens on the right, with an order button.",
          },
        ],
      },
      {
        id: "WM-07",
        name: "New product",
        purpose: "Describe a product once, so it can be ordered and sold.",
        folder: "02-warehouse-manager/07-new-product",
        hasPhone: false,
        options: [
          {
            name: "Three sections with a preview",
            about:
              "What it is, buying and selling, in the warehouse. The finished product card grows on the right.",
          },
          {
            name: "Three columns",
            about:
              "Everything visible at once, with the money column working out what each piece and carton earns.",
          },
          {
            name: "Start with the barcode",
            about:
              "Scan the pack first, then fill in the rest. Made for adding many products while standing at the shelf.",
          },
          {
            name: "Side panel",
            about: "All fields in a narrow panel over the catalog, with “Save and add another”.",
          },
        ],
      },
      {
        id: "WM-08",
        name: "Product detail",
        purpose: "Answer “do we have it, where, and what does it cost?” for one product.",
        folder: "02-warehouse-manager/08-product-detail",
        hasPhone: false,
        options: [
          {
            name: "Totals, then movements",
            about: "Picture, four stock numbers and the list of every movement in tabs below.",
          },
          {
            name: "Where the bottles are",
            about:
              "One bar splits 90 into free and reserved. Below it, how the stock got here, step by step.",
          },
          {
            name: "Stock over time",
            about:
              "A chart of the last six days with the reorder line, beside the three numbers as bars.",
          },
          {
            name: "Product sheet",
            about:
              "Large picture and all facts on the left, stock by warehouse and what is coming and going on the right.",
          },
        ],
      },
    ],
  },
  {
    id: "suppliers",
    name: "Suppliers",
    plans: ["integrate-master-data-api"],
    screens: [
      {
        id: "SU-01",
        name: "Suppliers",
        purpose: "Find a supplier, call them, or see what the company owes them.",
        folder: "04-suppliers/01-suppliers",
        hasPhone: false,
        options: [
          {
            name: "Table",
            about: "Person, phone, delivery days, debt and whether they answer online or by phone.",
          },
          {
            name: "Who we owe",
            about: "Sorted by debt with a bar for each supplier. New debt of today beside it.",
          },
          {
            name: "Cards",
            about: "One card for each supplier with what they sell. A call is one tap away.",
          },
          {
            name: "List and detail",
            about: "The list stays at the left while Fresh Foods is open.",
          },
        ],
      },
      {
        id: "SU-02",
        name: "New supplier",
        purpose: "Add a company that City Traders buys from.",
        folder: "04-suppliers/02-new-supplier",
        hasPhone: false,
        options: [
          {
            name: "Three sections",
            about: "Who, where, how they work. The explanation stands beside the fields.",
          },
          {
            name: "Business card",
            about: "The card fills itself while Sadia types from the paper one.",
          },
          {
            name: "Quick panel",
            about: "Name and phone are enough. The rest is optional and can be closed.",
          },
          {
            name: "Days on a line",
            about:
              "Delivery and payment days sit on a line with real dates, so nobody mixes them up.",
          },
        ],
      },
      {
        id: "SU-03",
        name: "Supplier detail",
        purpose: "See everything about one supplier before calling, ordering or paying.",
        folder: "04-suppliers/03-supplier-detail",
        hasPhone: false,
        options: [
          { name: "Overview", about: "Four numbers, the orders, and the contact beside them." },
          {
            name: "What we buy there",
            about:
              "A fixed contact panel at the left. The page is their five products, with an order button on each.",
          },
          {
            name: "Promises on a time line",
            about:
              "Each order from the day it was sent to the day it came, against the day it was wanted.",
          },
          { name: "What we owe", about: "The debt leads, with the deliveries that make it grow." },
        ],
      },
      {
        id: "SU-04",
        name: "Invite a supplier to the portal",
        purpose: "Give a supplier access to its own orders.",
        folder: "04-suppliers/04-invite-supplier",
        hasPhone: false,
        options: [
          {
            name: "Small dialog",
            about: "Email and what Fresh Foods will see. Opens over the supplier page.",
          },
          { name: "With the email beside it", about: "Shows the exact email that Rahim gets." },
          {
            name: "Link and QR code",
            about: "After sending: copy the link, send it by phone, or let Rahim scan it.",
          },
          {
            name: "Phone or portal",
            about: "Compares both ways of working before asking for the address.",
          },
        ],
      },
    ],
  },
  {
    id: "shops",
    name: "Shops",
    plans: ["integrate-master-data-api"],
    screens: [
      {
        id: "SH-01",
        name: "Shops and dues",
        purpose: "See which shops owe money, who is late, and how much each shop may still buy.",
        folder: "05-shops/01-shops",
        hasPhone: false,
        options: [
          {
            name: "Table",
            about:
              "Each shop with the credit in use, the debt and who sells to it. Karim Store owes nothing.",
          },
          {
            name: "When it is due",
            about: "The same money by day: late, today, next 7 days and later. Call from the left.",
          },
          {
            name: "Credit rings",
            about:
              "A ring shows how much of the limit is used, and how much the shop can still buy.",
          },
          {
            name: "By salesperson",
            about:
              "One column for each person who sells, with their shops and what they still have to collect.",
          },
        ],
      },
      {
        id: "SH-02",
        name: "New shop",
        purpose: "Add a shop so that an order can be taken for it.",
        folder: "05-shops/02-new-shop",
        hasPhone: false,
        options: [
          {
            name: "Form and next steps",
            about: "A plain form. Beside it, what happens after saving and why the credit is 0.",
          },
          {
            name: "Shop front",
            about: "The name lands on the sign of the shop while Jamal types.",
          },
          {
            name: "One short story",
            about: "Four sentences with gaps to fill in. It reads like a note about a visit.",
          },
          {
            name: "Start on the map",
            about: "Jamal picks the area first and sees which warehouse sends the goods.",
          },
        ],
      },
      {
        id: "SH-03",
        name: "Shop detail",
        purpose: "Know one shop: what it owes, what it bought, how to reach it.",
        folder: "05-shops/03-shop-detail",
        hasPhone: false,
        options: [
          {
            name: "Numbers, orders, payments",
            about: "Four numbers, then the lists. Contact and terms stand at the right.",
          },
          {
            name: "Shop front",
            about: "The answer first: what the shop owes and by when. The story of the shop below.",
          },
          {
            name: "Credit as a bar",
            about: "The whole limit as one bar. What is used, and what the shop can still buy.",
          },
          {
            name: "Visit card",
            about: "Map, person and phone at the left, everything that happened at the right.",
          },
        ],
      },
      {
        id: "SH-04",
        name: "Credit limit and payment days",
        purpose: "Decide how much a shop may owe, and how long it has to pay.",
        folder: "05-shops/04-credit-terms",
        hasPhone: false,
        options: [
          {
            name: "Quick window",
            about: "Two fields on the shop page, and what they mean for the waiting order.",
          },
          {
            name: "Next to the others",
            about: "A slider under the limits of all other Dhaka shops. Karim Store starts small.",
          },
          {
            name: "Now and after",
            about: "Left what is true today, right what changes after saving.",
          },
          {
            name: "Days on a calendar",
            about:
              "The payment days on real dates, and the limit as a bar with the first order in it.",
          },
        ],
      },
    ],
  },
  {
    id: "purchase-orders",
    name: "Purchase orders",
    plans: ["integrate-stock-and-purchasing-api"],
    screens: [
      {
        id: "WM-09",
        name: "Purchase orders",
        purpose: "Follow every order to a supplier, and see which one needs something.",
        folder: "02-warehouse-manager/09-purchase-orders",
        hasPhone: false,
        options: [
          {
            name: "Table with status tabs",
            about:
              "One row for each order: status, arrival, pieces received and amount. Late orders say so in red.",
          },
          {
            name: "Board",
            about:
              "Orders move from left to right as they progress. Good for seeing where work piles up.",
          },
          {
            name: "Who has to act",
            about:
              "Grouped by person instead of status: you, Shakil, the supplier, the warehouse. Finished orders are folded away.",
          },
          {
            name: "Week of arrivals",
            about:
              "The coming week as a calendar, with late deliveries in red, and orders without a date beside it.",
          },
        ],
      },
      {
        id: "WM-10",
        name: "New purchase order",
        purpose: "Order goods from one supplier for one warehouse.",
        folder: "02-warehouse-manager/10-new-purchase-order",
        hasPhone: false,
        options: [
          {
            name: "Form with a running total",
            about:
              "Three choices on top, lines below, the total and the approval warning beside them. More from the same supplier is one tap away.",
          },
          {
            name: "Shop from the supplier",
            about:
              "The supplier’s products as pictures. Tap what is needed and the order fills on the right.",
          },
          {
            name: "Rows for the keyboard",
            about:
              "A grid for long orders: type or scan, Tab, Enter. Cartons and pieces side by side.",
          },
          {
            name: "Fill in the paper",
            about:
              "The order looks like the page the supplier will see. Parts with a pink line are changed in place.",
          },
        ],
      },
      {
        id: "WM-11",
        name: "Purchase order draft: send for approval",
        purpose: "Look over a draft once more and send it to the person who may approve it.",
        folder: "02-warehouse-manager/11-send-for-approval",
        hasPhone: false,
        options: [
          {
            name: "Route on top",
            about:
              "Three people in a row show where the order goes next and why. Lines and facts below.",
          },
          {
            name: "Short question",
            about:
              "A dialog names the person who will decide and repeats the total. One tap, no surprise.",
          },
          {
            name: "The paper and a check",
            about:
              "The order as the supplier will see it, beside four checks. The one that needs Shakil is amber.",
          },
          {
            name: "Steps and a fixed bar",
            about:
              "Five steps show the whole life of the order. The total and the button stay at the bottom while scrolling.",
          },
        ],
      },
      {
        id: "WM-12",
        name: "Approve or send back",
        purpose: "Say yes to spending money, or send the order back with a reason.",
        folder: "02-warehouse-manager/12-approve-or-send-back",
        hasPhone: false,
        options: [
          {
            name: "The order with a fixed bar",
            about:
              "The whole order with three facts that help to decide. Approve and Send back stay at the bottom.",
          },
          {
            name: "Queue",
            about:
              "Everything that waits on the left, the open order on the right. Approve one and the next one opens.",
          },
          {
            name: "One question",
            about:
              "The request as a sentence in large type, answered with need, price and debt. Made for ten seconds of attention.",
          },
          {
            name: "A decision with a reason",
            about:
              "Both answers as choices. Sending back opens the reason, which Sadia reads in the draft.",
          },
        ],
      },
      {
        id: "WM-13",
        name: "Record the supplier’s answer",
        purpose: "Save what a supplier said on the phone, for those who do not log in.",
        folder: "02-warehouse-manager/13-phone-answer",
        hasPhone: false,
        options: [
          {
            name: "Yes or no dialog",
            about:
              "Two large answers, then a date with quick choices. The dialog says who is recording it.",
          },
          {
            name: "Call sheet",
            about:
              "The number is large enough to dial, with the two questions to ask and a calendar to tap while talking.",
          },
          {
            name: "Both answers side by side",
            about: "No dialog. Yes has a calendar, no has the usual reasons. One tap finishes it.",
          },
          {
            name: "On the calendar",
            about:
              "The promised day is chosen between the other deliveries, so two trucks do not come on the same morning.",
          },
        ],
      },
      {
        id: "WM-14",
        name: "Follow a purchase order and close it",
        purpose:
          "See how much of an order came, what is owed, and end the wait when the rest will not come.",
        folder: "02-warehouse-manager/14-follow-and-close",
        hasPhone: false,
        options: [
          {
            name: "Four numbers and a history",
            about:
              "Ordered, good, damaged and owed on top. The line, the receipt and everything that happened below.",
          },
          {
            name: "What now?",
            about:
              "The page explains the situation in one sentence and offers the two ways out: wait, or close.",
          },
          {
            name: "Ordered, arrived, pay",
            about:
              "Three cards from left to right that must agree with each other. Explains why the amount is not 5,000.",
          },
          {
            name: "Closing it",
            about:
              "The dialog for “Stop waiting” with what is kept, what is paid and what the supplier will see.",
          },
        ],
      },
    ],
  },
  {
    id: "receiving",
    name: "Receiving and putaway",
    plans: ["integrate-stock-and-purchasing-api"],
    screens: [
      {
        id: "WS-03",
        name: "Arrivals",
        purpose: "Find the order that belongs to the truck at the gate and start counting.",
        folder: "03-warehouse-staff/03-arrivals",
        hasPhone: true,
        options: [
          {
            name: "Table",
            about:
              "Four accepted orders with pictures of the products, pieces still to come and a Count button.",
          },
          {
            name: "Whose truck is it?",
            about: "A card for each supplier with everything that should be on the truck.",
          },
          {
            name: "By day",
            about:
              "A week on top. Today’s trucks first, then those that should have come on Thursday, with a Call button.",
          },
          {
            name: "List and contents",
            about:
              "Choose an order and see products, barcodes, cartons and the shelf they will go to.",
          },
        ],
      },
      {
        id: "WS-04",
        name: "Count a delivery",
        purpose: "Record how many pieces really came, with batch and expiry date.",
        folder: "03-warehouse-staff/04-count-delivery",
        hasPhone: true,
        options: [
          {
            name: "Cartons and loose",
            about:
              "Count full cartons and loose pieces. The page adds them up and compares with the order.",
          },
          {
            name: "Number pad",
            about: "One large number with a pad for the thumb or a touch screen at the gate.",
          },
          {
            name: "Tap the cartons",
            about: "Every carton is a picture. Tap it when it is checked, and the total grows.",
          },
          {
            name: "Paper against eyes",
            about: "What the delivery note says beside what is really there, line by line.",
          },
        ],
      },
      {
        id: "WS-05",
        name: "Quality check: batch, expiry, damage",
        purpose: "Part the good pieces from the damaged ones and save the receipt.",
        folder: "03-warehouse-staff/05-quality-check",
        hasPhone: true,
        options: [
          {
            name: "Split the bar",
            about:
              "One bar for all pieces. Pull the handle to part good from damaged, and read what will happen.",
          },
          {
            name: "Four questions",
            about:
              "Packaging, labels, expiry and seals with Yes or No. A No opens the count of damaged pieces.",
          },
          { name: "Mark the pieces", about: "A square for each piece. Tap the damaged ones." },
          {
            name: "Two bins",
            about:
              "Good goes to a shelf, damaged goes to quarantine. Each bin has a large counter.",
          },
        ],
      },
      {
        id: "WS-06",
        name: "Goods receipt",
        purpose: "Confirm what was saved and lead to the shelf.",
        folder: "03-warehouse-staff/06-receipt-saved",
        hasPhone: true,
        options: [
          { name: "Done", about: "A short confirmation with two numbers and one large next step." },
          {
            name: "Paper receipt",
            about: "The receipt as a document to print and sign with the driver.",
          },
          {
            name: "What changed",
            about: "Three numbers before and after, and the lines written in the stock history.",
          },
          {
            name: "Journey of the goods",
            about: "Five steps from order to shop. Three are done, the fourth is Jamal’s.",
          },
        ],
      },
      {
        id: "WS-07",
        name: "Waiting for a shelf",
        purpose: "See what still lies in the receiving area and where it should go.",
        folder: "03-warehouse-staff/07-putaway-queue",
        hasPhone: true,
        options: [
          {
            name: "Table",
            about:
              "Product, batch, pieces and the suggested shelf, with the delivery you just counted on top.",
          },
          {
            name: "Shelf signs",
            about: "Each card starts with the shelf code, painted as large as on the rack.",
          },
          {
            name: "One walk",
            about: "The warehouse from above with four numbered stops and the route from the gate.",
          },
          { name: "By zone", about: "Fill a trolley for one zone and take it there." },
        ],
      },
      {
        id: "WS-08",
        name: "Put goods on a shelf",
        purpose: "Move goods from the receiving area to a shelf, so shops can buy them.",
        folder: "03-warehouse-staff/08-put-on-shelf",
        hasPhone: true,
        options: [
          {
            name: "Three steps",
            about:
              "Scan the product, scan the shelf, say how many. A wrong shelf stops at step two.",
          },
          {
            name: "Rack from the front",
            about:
              "The rack as it looks when Jamal stands in front of it. The right level is marked.",
          },
          {
            name: "One giant sign",
            about:
              "The shelf code can be read from the other side of the hall. One button when it is done.",
          },
          {
            name: "Split over shelves",
            about: "One batch on more than one shelf, with a count for each and what is left.",
          },
        ],
      },
    ],
  },
  {
    id: "stock",
    name: "Stock, batches and reorder",
    plans: ["integrate-stock-and-purchasing-api", "add-batches-and-reorder-planner"],
    screens: [
      {
        id: "WM-17",
        name: "Inventory",
        purpose:
          "See how much of each product there is, how much is promised to shops, and what needs action.",
        folder: "02-warehouse-manager/17-inventory",
        hasPhone: false,
        options: [
          {
            name: "Table with a bar",
            about:
              "Four totals, then each product with a bar that splits free and held pieces. Filters on top.",
          },
          {
            name: "Three lanes",
            about: "Products sorted by what to do: order again, sell soon, or nothing. No table.",
          },
          {
            name: "List and detail",
            about:
              "The list stays at the left. One product shows its split as a ring, with shelf and batch below.",
          },
          {
            name: "Two warehouses, mirrored",
            about:
              "The product in the middle, Dhaka to the left and Chattogram to the right. Made for the owner.",
          },
        ],
      },
      {
        id: "WM-18",
        name: "Stock of one product by shelf and batch",
        purpose:
          "Explain one stock number: on which shelf, in which batch, held for whom, and how it got there.",
        folder: "02-warehouse-manager/18-stock-by-shelf",
        hasPhone: false,
        options: [
          {
            name: "The sum on top",
            about:
              "90 minus 20 is 70, in large numbers. Shelf, other warehouse and held orders below, movements beside them.",
          },
          {
            name: "On the floor plan",
            about:
              "The whole warehouse in grey and the one shelf in pink. Details of that shelf at the right.",
          },
          {
            name: "The path of 100 bottles",
            about: "One picture from the supplier to the shelf to the order. Widths are to scale.",
          },
          {
            name: "A bank statement",
            about:
              "In, out and what is left after every movement. The last line proves the number.",
          },
        ],
      },
      {
        id: "WM-19",
        name: "Stock movements",
        purpose: "Answer “why is this number what it is?” with the full, unchangeable history.",
        folder: "02-warehouse-manager/19-stock-movements",
        hasPhone: false,
        options: [
          {
            name: "By day",
            about:
              "Two days, each a table of its own with a total in the header. Filters by kind on top.",
          },
          {
            name: "As events",
            about:
              "Movements that belong together are one sentence: “Jamal received 100 pieces from Fresh Foods”.",
          },
          {
            name: "From and to",
            about:
              "Each row is a route with an arrow. The colour of the arrow tells what kind of move it was.",
          },
          {
            name: "Kinds, list, detail",
            about:
              "Three columns. Built to look something up: choose a kind, choose a row, read everything about it.",
          },
        ],
      },
      {
        id: "WM-20",
        name: "Batches and expiry",
        purpose: "Sell goods before they expire, and take expired goods off the shelf.",
        folder: "02-warehouse-manager/20-batches",
        hasPhone: false,
        options: [
          {
            name: "Table by date",
            about:
              "Soonest first. A small bar and words tell how long is left. The value stands at the end of the row.",
          },
          {
            name: "Timeline",
            about:
              "Batches as marks on a 30-day line. The pink line is today, the number is the free pieces.",
          },
          {
            name: "By urgency",
            about: "Expired, next 2 weeks, 2 to 4 weeks. Each group shows what it is worth.",
          },
          {
            name: "Money at risk",
            about:
              "Starts with the loss. Batches in order of value, and three ways to act on the chosen one.",
          },
        ],
      },
      {
        id: "WM-21",
        name: "Batch detail and recall",
        purpose: "Stop a bad batch in seconds and find every piece of it.",
        folder: "02-warehouse-manager/21-batch-recall",
        hasPhone: false,
        options: [
          {
            name: "Where it is now",
            about: "One bar for 100 bottles in three parts. Shops to call and the history below.",
          },
          {
            name: "Map of the journey",
            about:
              "From the supplier through the warehouse to the shop. The thickness of a line follows the number of pieces.",
          },
          {
            name: "Recall in four steps",
            about:
              "Stop, find, call, send back. The page tells Sadia what to do next and keeps score.",
          },
          {
            name: "The moment before",
            about:
              "The batch is still good. Reason, note, and what happens to 70 pieces and one shop.",
          },
        ],
      },
      {
        id: "WM-23",
        name: "Reorder planner",
        purpose: "Order in time, and not too much.",
        folder: "02-warehouse-manager/23-reorder-planner",
        hasPhone: false,
        options: [
          {
            name: "Table and a fixed bar",
            about:
              "All products with speed, stock and days left. Two are ticked with an amount, and the bar makes both orders.",
          },
          {
            name: "By supplier",
            about:
              "One card for each supplier to order from today. The rest is a quiet list below.",
          },
          {
            name: "Days left as bars",
            about:
              "The bar is how long it lasts, the marker is when a delivery could be here. A bar that ends too close to the marker is pink.",
          },
          {
            name: "One question at a time",
            about:
              "A chart shows what happens with and after the order. Change the amount, then make it or skip.",
          },
        ],
      },
    ],
  },
  {
    id: "sales-orders",
    name: "Sales orders",
    plans: ["integrate-sales-fulfillment-api"],
    screens: [
      {
        id: "SH-05",
        name: "Sales orders",
        purpose:
          "Find an order, and see how far each one is on its way to the shop and to the money.",
        folder: "05-shops/05-sales-orders",
        hasPhone: false,
        options: [
          {
            name: "Table",
            about:
              "All orders with state, payment and the day the shop wants them. Tabs split the 101 orders.",
          },
          {
            name: "Board",
            about: "One column for each state, so everybody sees where the work stands.",
          },
          {
            name: "By delivery day",
            about: "Pick a day, see what has to reach the shops and how far each order is.",
          },
          {
            name: "The way of an order",
            about: "Seven stops from entered to paid. The dot shows where each order is now.",
          },
        ],
      },
      {
        id: "SH-06",
        name: "New sales order",
        purpose: "Write down what a shop wants, with the right price and with a look at the stock.",
        folder: "05-shops/06-new-sales-order",
        hasPhone: false,
        options: [
          {
            name: "Form with quick search",
            about:
              "Shop, warehouse and day on top. Type three letters, press Enter, and the line is there.",
          },
          {
            name: "Shelf and basket",
            about: "Pictures of the products with the free stock. The basket stands at the right.",
          },
          {
            name: "Order pad",
            about: "It looks like the paper pad Jamal carries, but the sum is done for them.",
          },
          {
            name: "One product at a time",
            about: "Big picture, big numbers and a keypad, for a tablet on the shop counter.",
          },
        ],
      },
      {
        id: "SH-07",
        name: "Pending sales order",
        purpose:
          "See that the order is saved, know that nothing is held yet, and cancel it if the shop changes its mind.",
        folder: "05-shops/07-pending-order",
        hasPhone: false,
        options: [
          {
            name: "Order page",
            about: "The warning first, then the lines, what happened and the shop.",
          },
          {
            name: "Where it stands",
            about: "Five steps with the open one in pink. The facts stay small below.",
          },
          {
            name: "Slip and cancel",
            about: "The order as a slip with a stamp. The reasons to cancel are one tap away.",
          },
          {
            name: "My orders",
            about:
              "Jamal keeps all their orders at the left and reads the answer of Sadia like a message.",
          },
        ],
      },
      {
        id: "SH-08",
        name: "Confirm and reserve stock",
        purpose: "Say yes to an order, so that the goods are held for this shop.",
        folder: "05-shops/08-confirm-and-reserve",
        hasPhone: false,
        options: [
          {
            name: "Two checks",
            about: "Stock with shelf and batch, then credit. One button at the right.",
          },
          {
            name: "On the shelf",
            about: "The 90 pieces of shelf A-01-03, and the 20 that this order takes.",
          },
          {
            name: "Now and after",
            about: "A window with four numbers that change. Quick for somebody who knows the shop.",
          },
          {
            name: "All waiting orders",
            about:
              "Confirm one after the other. For a shop above its limit the reason opens in the row.",
          },
        ],
      },
      {
        id: "SH-11",
        name: "Delivered order",
        purpose: "See that an order arrived, what the shop took, and what is still to pay.",
        folder: "05-shops/11-delivered-order",
        hasPhone: false,
        options: [
          {
            name: "Order page",
            about: "Five steps on top, then the goods, the money and the shop.",
          },
          {
            name: "On the map",
            about: "The road of Jamal at the left, the result and the payment at the right.",
          },
          {
            name: "The day of the order",
            about: "One line from 9 AM to 6 PM. The colours show where the time went.",
          },
          {
            name: "What changed",
            about: "The shop with its goods, and three numbers that moved: stock, debt and cash.",
          },
        ],
      },
    ],
  },
  {
    id: "invoices",
    name: "Invoices and payments",
    plans: ["integrate-sales-fulfillment-api"],
    screens: [
      {
        id: "SH-09",
        name: "Invoices",
        purpose: "Find an invoice to print it, or to see if it is paid.",
        folder: "05-shops/09-invoices",
        hasPhone: false,
        options: [
          {
            name: "Table",
            about: "Total, what is still to pay and until when. Print from the row.",
          },
          {
            name: "Paper wall",
            about: "Each invoice looks like its paper, with a stamp that tells its state.",
          },
          { name: "List and paper", about: "The invoice opens beside the list, ready to print." },
          { name: "By day", about: "How much was invoiced each day, and how much of it came in." },
        ],
      },
      {
        id: "SH-10",
        name: "Invoice",
        purpose: "Read, print or hand over the invoice of one order.",
        folder: "05-shops/10-invoice",
        hasPhone: false,
        options: [
          {
            name: "Paper and facts",
            about: "The invoice as it prints, with the open amount and the people beside it.",
          },
          {
            name: "Print view",
            about: "The whole window is the paper. Copies and paper size at the right.",
          },
          {
            name: "Two halves",
            about:
              "Dark half for what is still to pay, light half for what was sold. It prints like this too.",
          },
          {
            name: "The money first",
            about: "What is open and what was paid. The paper stands small beside it.",
          },
        ],
      },
      {
        id: "SH-12",
        name: "Record a payment and split it",
        purpose: "Write down money that a shop paid, and see which orders it pays.",
        folder: "05-shops/12-record-payment",
        hasPhone: false,
        options: [
          {
            name: "Form and table",
            about: "What came in at the left. What it pays and what is left at the right.",
          },
          {
            name: "Filling the orders",
            about:
              "Three glasses, as tall as the open amount. The money fills them from the oldest.",
          },
          {
            name: "Keypad and slip",
            about: "Type the amount in big numbers. The slip for the shop writes itself.",
          },
          {
            name: "Down the line",
            about: "The money runs from order to order, and you see how much is still to use.",
          },
        ],
      },
      {
        id: "SH-13",
        name: "Shop ledger: bills and payments",
        purpose:
          "Answer the question of a shop: what did I buy, what did I pay, and why do I owe this?",
        folder: "05-shops/13-shop-ledger",
        hasPhone: false,
        options: [
          {
            name: "Statement",
            about: "Line by line with the debt after each one, like a bank paper.",
          },
          {
            name: "Money and orders",
            about:
              "Orders at the left, money at the right. A ribbon shows which payment paid which order.",
          },
          {
            name: "The debt over time",
            about:
              "It goes up with a delivery and down with a payment. The last lines stand below.",
          },
          {
            name: "Order by order",
            about: "Each order is one bar, filled by its payments. Open orders come first.",
          },
        ],
      },
    ],
  },
  {
    id: "delivery",
    name: "Picking, packing and delivery",
    plans: ["integrate-sales-fulfillment-api", "add-warehouse-map-and-scanner"],
    screens: [
      {
        id: "WS-09",
        name: "Scan",
        purpose: "Find a product by its barcode and do something with it.",
        folder: "03-warehouse-staff/09-scan",
        hasPhone: true,
        options: [
          {
            name: "Camera first",
            about: "The camera fills the page. The result rises from the bottom.",
          },
          {
            name: "Camera and card",
            about:
              "A small camera with everything scanned today, and a full product card beside it.",
          },
          {
            name: "Scan, then choose",
            about: "After the scan the page asks what to do. Six large choices.",
          },
          {
            name: "Scan many",
            about: "Scan without stopping. The list counts, then becomes a sales order.",
          },
        ],
      },
      {
        id: "WS-10",
        name: "Orders to pick",
        purpose: "Choose which order to pick, and start it.",
        folder: "03-warehouse-staff/10-pick-lists",
        hasPhone: true,
        options: [
          {
            name: "Table",
            about: "One row for each order with products, progress and the day the shop wants it.",
          },
          {
            name: "Three columns",
            about: "Not started, picking, packed. An order moves to the right as work goes on.",
          },
          {
            name: "One suggestion",
            about: "The page names the order to finish first. The other six are below.",
          },
          {
            name: "By shelf",
            about: "Several orders in one walk. Each shelf shows how many pieces go to which shop.",
          },
        ],
      },
      {
        id: "WS-11",
        name: "Pick an order",
        purpose: "Take the right pieces from the right shelves for one order.",
        folder: "03-warehouse-staff/11-pick-order",
        hasPhone: true,
        options: [
          {
            name: "One product at a time",
            about:
              "Shelf, product and number, readable from an arm’s length. Nothing else to decide.",
          },
          {
            name: "Whole list",
            about: "All 17 products by zone with tick boxes, like the paper list.",
          },
          {
            name: "Walk on the map",
            about:
              "The floor from above with the next seven racks and the current product beside it.",
          },
          {
            name: "In front of the rack",
            about:
              "The rack from the front. The level to take from is marked, with the number beside it.",
          },
        ],
      },
      {
        id: "WS-12",
        name: "Pack an order",
        purpose: "Check that the box is right and make the invoice.",
        folder: "03-warehouse-staff/12-pack-order",
        hasPhone: true,
        options: [
          {
            name: "Fill the box",
            about:
              "The box on the page fills up with every piece. The total is confirmed in one step.",
          },
          {
            name: "Invoice beside it",
            about: "What was packed at the left, the invoice it will become at the right.",
          },
          {
            name: "Scan every piece",
            about: "20 squares turn green one by one. For orders where a mistake is expensive.",
          },
          {
            name: "Label for the box",
            about: "The page ends with a label to print and three small checks.",
          },
        ],
      },
      {
        id: "WS-13",
        name: "Assign a delivery",
        purpose: "Give a packed order to somebody who brings it to the shop.",
        folder: "03-warehouse-staff/13-assign-delivery",
        hasPhone: false,
        options: [
          {
            name: "Small window",
            about: "Opens above the order. Four people with their load, Jamal is chosen.",
          },
          {
            name: "Team cards",
            about: "A card for each person with the areas they already go to.",
          },
          {
            name: "Plan of the day",
            about: "A line for each person with all stops. The order is pulled into a line.",
          },
          {
            name: "Map",
            about:
              "Karim Store on the map with the stops of Jamal and Nasima, so the detour is visible.",
          },
        ],
      },
      {
        id: "WS-14",
        name: "Dispatch",
        purpose: "Follow all deliveries of the day, from packed to delivered.",
        folder: "03-warehouse-staff/14-dispatch",
        hasPhone: true,
        options: [
          { name: "Table", about: "All ten with the person, the money to collect and the status." },
          {
            name: "Three columns",
            about: "Being picked, ready, on the road. An order moves to the right.",
          },
          {
            name: "By person",
            about:
              "One card for each person with their stops in order and the money they will collect.",
          },
          {
            name: "Map",
            about: "Stops on the map, colour shows the status. The list is beside it.",
          },
        ],
      },
      {
        id: "WS-15",
        name: "Send the goods out",
        purpose: "Say that the goods have left the warehouse.",
        folder: "03-warehouse-staff/15-send-out",
        hasPhone: true,
        options: [
          {
            name: "Check, then go",
            about: "Three things to have in the hand, the shop beside it.",
          },
          {
            name: "Map",
            about: "The way to Mirpur fills the page. Goods, money and buttons lie on a card.",
          },
          {
            name: "Load the van",
            about: "All packed orders of Jamal at once. The van shows what is in.",
          },
          {
            name: "Slide to leave",
            about:
              "One centred card with what will change and a slider that cannot be hit by accident.",
          },
        ],
      },
      {
        id: "WS-16",
        name: "Complete a delivery and take payment",
        purpose: "Record that the shop took the goods and what it paid.",
        folder: "03-warehouse-staff/16-complete-delivery",
        hasPhone: true,
        options: [
          {
            name: "Two questions",
            about: "Did Karim take everything, and how much is paid now? Both on one page.",
          },
          {
            name: "Cash desk",
            about: "A number pad and a large amount. The rest is worked out while typing.",
          },
          {
            name: "Goods, money, code",
            about: "Three steps. The last one is the six-digit code that the shop received.",
          },
          {
            name: "On the invoice",
            about: "The payment is written on the invoice itself. Karim signs on the screen.",
          },
        ],
      },
      {
        id: "WS-17",
        name: "Failed delivery and new attempt",
        purpose: "Say why the goods were not delivered and plan the next try.",
        folder: "03-warehouse-staff/17-failed-delivery",
        hasPhone: true,
        options: [
          { name: "Form", about: "Five reasons, a note, and who tries again." },
          {
            name: "Reason, then what now",
            about:
              "Five large tiles. The answer opens the next question, with a way to bring the goods back.",
          },
          {
            name: "On the timeline",
            about:
              "The failed try is written into the story of the order, and the second try follows directly.",
          },
          {
            name: "Side panel",
            about: "Opens over the list of deliveries, so Jamal does not lose the next stop.",
          },
        ],
      },
    ],
  },
  {
    id: "transfers",
    name: "Transfers, counts and returns",
    plans: ["integrate-transfers-and-counts-api", "integrate-sales-fulfillment-api"],
    screens: [
      {
        id: "WM-22",
        name: "Transfers between warehouses",
        purpose: "Move goods between Dhaka and Chattogram without losing a piece.",
        folder: "02-warehouse-manager/22-transfers",
        hasPhone: false,
        options: [
          {
            name: "Table with tabs",
            about:
              "All ten transfers with route, pictures of the products and status. Differences have a tab of their own.",
          },
          {
            name: "List and route",
            about:
              "Choose a transfer at the left. The route shows how far it is, with what was sent below.",
          },
          {
            name: "Board",
            about:
              "Four columns: not sent, on the way, arrived, with a difference. A broken or missing piece is spelled out on the card.",
          },
          {
            name: "A good idea first",
            about:
              "Starts with a suggestion: milk powder expires soon in Chattogram and sells faster in Dhaka.",
          },
        ],
      },
      {
        id: "WS-18",
        name: "Stock counts and adjustments",
        purpose: "Compare what lies on the shelf with what StockFlow thinks.",
        folder: "03-warehouse-staff/18-stock-counts",
        hasPhone: true,
        options: [
          {
            name: "Count sheet",
            about:
              "All lines in one table: what StockFlow says, what was counted, the difference and the reason.",
          },
          {
            name: "Shelf by shelf",
            about:
              "The rack at the left shows where to stand. Only the lines of this shelf are open.",
          },
          {
            name: "Only what differs",
            about: "Ten lines match and step back. The page is about the two missing tins.",
          },
          {
            name: "Blind count",
            about: "One line at a time with a number pad. The expected number stays hidden.",
          },
        ],
      },
      {
        id: "WS-19",
        name: "Returns and quarantine",
        purpose: "Decide what happens with goods that cannot be sold as they are.",
        folder: "03-warehouse-staff/19-returns-quarantine",
        hasPhone: false,
        options: [
          {
            name: "Table",
            about:
              "Product, reason and origin in a row, with the three possible decisions as buttons.",
          },
          {
            name: "One by one",
            about:
              "One product fills the page with three large choices and what each means for the money.",
          },
          {
            name: "Four columns",
            about:
              "Drag from “To decide” to send back, shelf or throw away. Earlier decisions stay visible.",
          },
          {
            name: "By origin",
            about:
              "Broken on arrival at the left, back from shops at the right, with what the shop owes less.",
          },
        ],
      },
    ],
  },
  {
    id: "insights",
    name: "Dashboards, tasks and reports",
    plans: ["integrate-workspace-insights-api"],
    screens: [
      {
        id: "WM-15",
        name: "Owner dashboard",
        purpose: "Know in half a minute how the business stands and what needs the owner.",
        folder: "02-warehouse-manager/15-owner-dashboard",
        hasPhone: false,
        options: [
          {
            name: "Totals, chart, waiting",
            about:
              "Four totals, a week of pieces in and out, and what needs approval beside it. Warehouses and low stock below.",
          },
          {
            name: "Morning list",
            about:
              "No chart. Five sentences in order of urgency, each with one button. Money and warehouses stay at the side.",
          },
          {
            name: "One big number",
            about:
              "The value of the stock leads on a dark band with the three other amounts under it. Then the week and the approvals.",
          },
          {
            name: "Tiles",
            about:
              "Nine tiles of different sizes. The pink one always holds what waits for Shakil.",
          },
        ],
      },
      {
        id: "WM-16",
        name: "Manager dashboard",
        purpose:
          "Start the day in one warehouse: what must be confirmed, what is late, what is running out.",
        folder: "02-warehouse-manager/16-manager-dashboard",
        hasPhone: false,
        options: [
          {
            name: "Orders to confirm first",
            about:
              "Counts on top, then the orders with a Confirm button on each row, and low stock beside them.",
          },
          {
            name: "From gate to shop",
            about:
              "Six stages from left to right with a count and one button each. Shows where work is stuck.",
          },
          {
            name: "Next order, ready to decide",
            about:
              "The next order is opened with stock and credit already checked. Everything else is a short list.",
          },
          {
            name: "The floor and a queue",
            about:
              "All racks as a small picture, and one mixed list of everything that waits for Sadia.",
          },
        ],
      },
      {
        id: "WS-01",
        name: "Staff home",
        purpose: "Tell a staff member what to do next, without searching.",
        folder: "03-warehouse-staff/01-staff-home",
        hasPhone: true,
        options: [
          {
            name: "Do this next",
            about:
              "One large task with a button. The four counts at the side, what comes after below.",
          },
          {
            name: "Four doors",
            about:
              "Receive, put on shelf, pick, deliver. Large enough to hit with a glove, each with its number.",
          },
          {
            name: "The day as a line",
            about:
              "Everything in one order: what is late, now, next. Jamal works from top to bottom.",
          },
          {
            name: "Inside and outside",
            about:
              "Warehouse work at the left, shops to visit at the right, with the money to collect.",
          },
        ],
      },
      {
        id: "WS-02",
        name: "My tasks",
        purpose: "See all work that is assigned to me or open in my warehouse, and start it.",
        folder: "03-warehouse-staff/02-my-tasks",
        hasPhone: true,
        options: [
          {
            name: "One list",
            about:
              "All tasks in one table, late ones first, with a tab for each kind and a button in every row.",
          },
          {
            name: "Three columns",
            about: "Receive, pick, deliver as three stacks of cards. Progress shows on the card.",
          },
          {
            name: "Checklist",
            about:
              "Late, today, on the road. Written as sentences to tick off, with what is already done at the side.",
          },
          {
            name: "One task at a time",
            about: "The current task fills the page. The rest waits in a queue.",
          },
        ],
      },
      {
        id: "WM-24",
        name: "Alerts",
        purpose: "Show what goes wrong before it costs money, and let the person act on it.",
        folder: "02-warehouse-manager/24-alerts",
        hasPhone: false,
        options: [
          {
            name: "Groups with a tab each",
            about: "All kinds on one page, each with its first rows and one button per row.",
          },
          {
            name: "Now, this week, later",
            about:
              "Sorted by how fast money is lost, not by kind. Similar alerts are joined into one card.",
          },
          {
            name: "Inbox",
            about:
              "Alerts at the left. The right explains one of them and offers three things to do.",
          },
          {
            name: "Five tiles",
            about:
              "One tile for each kind with its number. Low stock is larger because it can be solved here.",
          },
        ],
      },
      {
        id: "WM-25",
        name: "Reports",
        purpose: "Look back at sales, stock and money, and take the result to a meeting.",
        folder: "02-warehouse-manager/25-reports",
        hasPhone: false,
        options: [
          {
            name: "One page of charts",
            about:
              "Sales over time, best shops, best products, pieces in and out. No choosing first.",
          },
          {
            name: "A shelf of reports",
            about: "Six cards. Each shows its answer and a small chart, and opens the full report.",
          },
          {
            name: "Questions",
            about:
              "Choose a question and get a sentence as the answer, with the chart that proves it.",
          },
          {
            name: "Paper",
            about: "One printable page. Tick what belongs in it, then print it or send it.",
          },
        ],
      },
      {
        id: "WM-26",
        name: "Activity history",
        purpose: "Settle any question about who changed something, when and why.",
        folder: "02-warehouse-manager/26-activity",
        hasPhone: false,
        options: [
          {
            name: "Sentences",
            about:
              "One line for each thing that happened, written as a sentence. People and kinds can be filtered at the side.",
          },
          {
            name: "Audit table",
            about: "When, who, what, where, why. Dense, made to search and to download.",
          },
          {
            name: "A lane for each person",
            about:
              "The day from left to right, one lane for each person. Shows who was busy and when.",
          },
          {
            name: "List and proof",
            about:
              "Choose a line and see the values before and after, with the reason the person wrote.",
          },
        ],
      },
      {
        id: "WM-27",
        name: "AI assistant",
        purpose: "Get an answer in plain words without finding the right screen first.",
        folder: "02-warehouse-manager/27-ai-assistant",
        hasPhone: false,
        options: [
          {
            name: "Conversation",
            about:
              "A chat with earlier questions at the side. An answer can hold a table and a button that makes the orders.",
          },
          {
            name: "Start page",
            about: "Before the first question: one large field and six questions that work.",
          },
          {
            name: "Beside the work",
            about:
              "No page of its own. A panel over any screen that knows what Sadia is looking at.",
          },
          {
            name: "Answer as a page",
            about:
              "The question on top, one sentence as the answer, then the chart, the people and the source.",
          },
        ],
      },
    ],
  },
  {
    id: "portal",
    name: "Supplier portal",
    plans: ["integrate-platform-and-portal-api"],
    screens: [
      {
        id: "SU-05",
        name: "Supplier accepts the invitation",
        purpose: "Connect the login of the supplier with this company.",
        folder: "04-suppliers/05-accept-portal-invitation",
        hasPhone: false,
        options: [
          {
            name: "Log in and accept",
            about: "For the usual case here: the address already has a login.",
          },
          {
            name: "Already logged in: add a company",
            about: "One question and one button. Shows that both companies stay apart.",
          },
          {
            name: "New person",
            about:
              "Creates the login in one form, with an order at the left as an example of what comes.",
          },
          {
            name: "What you get",
            about:
              "Three plain reasons at the left, login at the right, for someone who has never heard of StockFlow.",
          },
        ],
      },
      {
        id: "SU-06",
        name: "Portal home and company picker",
        purpose: "See at once if an order waits, what to bring and what is owed.",
        folder: "04-suppliers/06-portal-dashboard",
        hasPhone: false,
        options: [
          {
            name: "Numbers and the open question",
            about: "Three numbers, then the one order that waits, with yes and no on it.",
          },
          {
            name: "Customers at the left",
            about:
              "The company picker is part of the page, for people who supply more than one company.",
          },
          { name: "What comes next", about: "Days in order: bring, answer, get paid." },
          {
            name: "Answer, bring, get paid",
            about: "Three columns for the three things a supplier does.",
          },
        ],
      },
      {
        id: "SU-07",
        name: "Portal: purchase orders",
        purpose: "Find an order and see which one needs an answer.",
        folder: "04-suppliers/07-portal-orders",
        hasPhone: false,
        options: [
          {
            name: "Table",
            about:
              "Wanted day and promised day stand next to each other. The open order is on top.",
          },
          {
            name: "Where each order is",
            about: "Four steps on every row: sent, answered, on the way, arrived.",
          },
          {
            name: "Calendar",
            about: "Orders on the days they are wanted or promised, with the open one beside it.",
          },
          {
            name: "Inbox",
            about: "Orders at the left like messages, the open one with its goods at the right.",
          },
        ],
      },
      {
        id: "SU-08",
        name: "Portal: accept or decline an order",
        purpose: "Say yes with a day, or no with a reason.",
        folder: "04-suppliers/08-answer-order",
        hasPhone: false,
        options: [
          {
            name: "Order and calendar",
            about: "The order at the left, the day at the right, one button that repeats the day.",
          },
          {
            name: "Yes or no",
            about: "Two halves of equal size. Yes asks for the day, no asks for the reason.",
          },
          {
            name: "On the order paper",
            about: "The answer is one sentence at the bottom of the order, filled in like a form.",
          },
          {
            name: "One question",
            about: "The product large at the left, the next days as a list at the right.",
          },
        ],
      },
      {
        id: "SU-09",
        name: "Portal: what arrived",
        purpose: "See what the company took and what it will pay for.",
        folder: "04-suppliers/09-order-result",
        hasPhone: false,
        options: [
          {
            name: "The sum",
            about: "100 brought, 10 broken, 90 paid. Reads like a line of arithmetic.",
          },
          {
            name: "The story",
            about: "From sent to checked in four steps, with the money at the right.",
          },
          {
            name: "Every piece",
            about: "Shows all 100 pieces. The ten broken ones are easy to see.",
          },
          {
            name: "The receipt",
            about: "Looks like the paper receipt, with what was taken off. Ready to print.",
          },
        ],
      },
      {
        id: "SU-10",
        name: "Portal: money owed and payments",
        purpose: "Know how much the company owes and why.",
        folder: "04-suppliers/10-portal-payments",
        hasPhone: false,
        options: [
          {
            name: "Orders with money open",
            about: "Three numbers and one row for each order that is not paid.",
          },
          {
            name: "One large number",
            about: "What is owed fills the page. What can come on top stands under it.",
          },
          { name: "Account book", about: "Every event in order with the open amount after it." },
          {
            name: "Now and next",
            about: "Three bars: yours now, after counting, and if you say yes.",
          },
        ],
      },
    ],
  },
  {
    id: "platform",
    name: "StockFlow admin",
    plans: ["integrate-platform-and-portal-api", "add-platform-problem-reports"],
    screens: [
      {
        id: "PA-01",
        name: "Platform dashboard",
        purpose:
          "See at a glance how many companies use StockFlow, on which plan, and who needs attention.",
        folder: "06-platform-admin/01-platform-dashboard",
        hasPhone: false,
        options: [
          {
            name: "Numbers and newest",
            about: "Four counts, the newest companies and the plans in use.",
          },
          {
            name: "Who needs you",
            about: "A late payment, a trial that ran out, an open report and a suspended company.",
          },
          { name: "Growth", about: "Each company stands on the line at the day it joined." },
          {
            name: "The street",
            about: "Each company is a warehouse. The roof tells its state, dark ones are closed.",
          },
        ],
      },
      {
        id: "PA-02",
        name: "Companies",
        purpose: "Find a company, see its plan and its state.",
        folder: "06-platform-admin/02-companies",
        hasPhone: false,
        options: [
          { name: "Table", about: "Plan, state, and how much of the plan each company uses." },
          {
            name: "List and detail",
            about: "City Traders is open at the right, with what an admin may see.",
          },
          { name: "Grouped by plan", about: "Four columns: trial, Starter, Business and no plan." },
          {
            name: "Room in the plan",
            about: "Each warehouse and person is a mark, so full plans show at once.",
          },
        ],
      },
      {
        id: "PA-03",
        name: "Company detail: suspend or reactivate",
        purpose: "Stop a company from working, or let it work again, without losing its data.",
        folder: "06-platform-admin/03-suspend-company",
        hasPhone: false,
        options: [
          {
            name: "Company page",
            about: "The facts at the left, the step with its effects at the right.",
          },
          {
            name: "Careful window",
            about:
              "The admin writes a reason and types the name, so nobody closes a company by mistake.",
          },
          {
            name: "What they will see",
            about: "The screen of the owner today and after suspending.",
          },
          {
            name: "Switches",
            about: "All companies with a switch. Turning one off asks for the reason in the row.",
          },
        ],
      },
      {
        id: "PA-04",
        name: "Plans",
        purpose: "Know what each plan costs and allows, change it, or hide it from new companies.",
        folder: "06-platform-admin/04-plans",
        hasPhone: false,
        options: [
          { name: "Two cards", about: "Price, limits, and the companies on each plan." },
          {
            name: "Side by side",
            about: "The plans as a table. Business is being changed in place.",
          },
          {
            name: "Change and preview",
            about: "The form at the left, the card that owners see at the right.",
          },
          { name: "What you get", about: "Each warehouse and person of a plan as a picture." },
        ],
      },
      {
        id: "PA-05",
        name: "Subscriptions and trials",
        purpose: "See whose trial ends soon, who pays, and who should be called.",
        folder: "06-platform-admin/05-subscriptions",
        hasPhone: false,
        options: [
          { name: "Table", about: "Plan, price, trial and the next step for each company." },
          {
            name: "Time line",
            about: "The free month and the plan after it, for each company, since August.",
          },
          {
            name: "Trials that end",
            about: "A calendar of four weeks, and which plan fits each company on trial.",
          },
          {
            name: "Money and states",
            about: "What comes in each month, and four columns from trial to stopped.",
          },
        ],
      },
      {
        id: "PA-06",
        name: "Problem reports",
        purpose: "See what does not work for the companies, and answer.",
        folder: "06-platform-admin/06-problem-reports",
        hasPhone: false,
        options: [
          { name: "Table", about: "Problem, company, page and the last message." },
          {
            name: "Inbox",
            about: "All reports at the left, the open one with an answer field at the right.",
          },
          {
            name: "Three columns",
            about: "Needs an answer, answered, closed. Each card shows the page of the problem.",
          },
          {
            name: "The open one first",
            about: "The waiting report is large and can be answered at once.",
          },
        ],
      },
      {
        id: "PA-07",
        name: "Problem report detail",
        purpose: "Understand one problem and answer the person who reported it.",
        folder: "06-platform-admin/07-problem-report",
        hasPhone: false,
        options: [
          {
            name: "Report page",
            about: "The message, the answer field, and what happened so far.",
          },
          {
            name: "Large picture",
            about: "The page with the problem fills the left side, the answer is at the right.",
          },
          {
            name: "Ready answers",
            about: "Three answers to start from. The text can still be changed.",
          },
          {
            name: "Conversation",
            about: "All messages with Sadia in one place, also from an earlier report.",
          },
        ],
      },
      {
        id: "PA-08",
        name: "System health and trial length",
        purpose: "Know whether StockFlow works, and set how long new companies can try it.",
        folder: "06-platform-admin/08-health-and-settings",
        hasPhone: false,
        options: [
          { name: "Two parts", about: "The check at the left, the trial length at the right." },
          {
            name: "One clear answer",
            about: "It works, in large letters. The settings follow below.",
          },
          {
            name: "Drawing of the system",
            about: "How the parts are connected, and which ones are not checked yet.",
          },
          {
            name: "Trial first",
            about:
              "The trial length as a slider, with what it means for a company that joins today.",
          },
        ],
      },
    ],
  },
];

export const draftScreens = draftModules.flatMap((module) => module.screens);
