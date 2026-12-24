import { test, expect } from '@uq/pw/test';
import { assertAccessibility } from '@uq/pw/lib/axe';

const uqpurple = 'rgb(81, 36, 122)'; // #51247a

const NVIVO_NEXT_STEPS_DROPIN = (prefix) => `${prefix}-3437656`;
const EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS = (prefix) => `${prefix}-3437655`;
const PRIVATE_ENDNOTE_DROPIN_EVENT = '3455330';

test.describe('Training', () => {
    async function openTheByWeekDropdown(trainingFilter, page) {
        await expect(trainingFilter.getByTestId('training-filter-week-list')).toHaveClass(/hidden/);
        await expect(trainingFilter.getByTestId('training-filter-week-label')).toBeVisible();
        await expect(trainingFilter.getByTestId('training-filter-week-container')).toBeVisible();
        await trainingFilter.getByTestId('training-filter-week-container').focus();

        await page.keyboard.press('Enter');
        await expect(trainingFilter.getByTestId('training-filter-week-list')).not.toHaveClass(/hidden/);
        await expect
            .poll(async () => trainingFilter.getByTestId('training-filter-week-list').locator('button').count())
            .toBe(15);
    }

    async function openTheByLocationDropdownByKeyboard(trainingFilter, page) {
        await expect(trainingFilter.getByTestId('training-filter-location-list')).not.toBeVisible();
        await expect(trainingFilter.getByTestId('training-filter-location-list')).toHaveClass(/hidden/);

        await expect(trainingFilter.getByTestId('training-filter-location-container')).toBeVisible();
        // an enter-key click on the campus parent opens the dropdown
        await trainingFilter.getByTestId('training-filter-location-container').focus();
        await page.keyboard.press('Enter');

        await expect(trainingFilter.getByTestId('training-filter-location-list')).not.toHaveClass(/hidden/);
        await expect
            .poll(async () => trainingFilter.getByTestId('training-filter-location-list').locator('button').count())
            .toBe(3);
    }

    test.describe('Miscellaneous checks', () => {
        test.beforeEach(async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html');
        });
        test('Passes accessibility', async ({ page }) => {
            const trainingElement = page.locator('library-training[hide-filter]');

            await expect(trainingElement.getByTestId('training-event-detail-toggle-3428487')).toBeVisible();

            await assertAccessibility(page, 'library-training', {
                // because we have more than one library-training instance on this test page,
                // it is complaining about uniquesness - multiple instances would never happen in actual use
                disabledRules: ['landmark-unique'],
            });
        });

        test('hides filter and category title on attributes set', async ({ page }) => {
            const trainingElement = page.getByTestId('hide-filter-test').locator('library-training[hide-filter]');
            await expect(trainingElement.locator('training-filter')).not.toBeVisible();

            await expect(trainingElement.locator('training-list')).toBeVisible();
            const trainingList = trainingElement.locator('training-list');

            await expect(trainingList.getByTestId('category-top-0').locator('h3')).toHaveClass(/visually-hidden/);
        });
    });

    test.describe('List component', () => {
        test.beforeEach(async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html');
        });
        test('toggles full list of rows on button click', async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html');
            await page.setViewportSize({ width: 1280, height: 900 });
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();

            await expect(trainingElement.locator('training-list')).toBeVisible();
            const trainingList = trainingElement.locator('training-list');

            // first 5 are visible
            await expect(trainingList.getByTestId('training-event-detail-toggle-3428487')).toBeVisible(); // Python with Spyder: Introduction to Data Science
            await expect(
                trainingList.getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail-toggle')),
            ).toBeVisible();
            await expect(
                trainingList.getByTestId(NVIVO_NEXT_STEPS_DROPIN('training-event-detail-toggle')),
            ).toBeVisible();
            await expect(trainingList.getByTestId('training-event-detail-toggle-6190074')).toBeVisible(); // UQ R User Group (UQRUG) both online and in person
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437656')).toBeVisible(); // NVivo: Next Steps
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437657')).toBeVisible(); // Introduction to the Unix Shell
            // 6th onward hidden
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437658')).not.toBeVisible(); // Introduction to Adobe Illustrator
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437659')).not.toBeVisible(); // Excel: processing data

            // click the Show more to expand the displayed events
            await expect(trainingList.getByTestId('training-events-toggle-full-list').first()).toBeVisible();
            await expect(trainingList.getByTestId('training-events-toggle-full-list').first()).toHaveText('Show more');
            await trainingList.getByTestId('training-events-toggle-full-list').first().click();

            // many, many now visible
            await expect(trainingList.getByTestId('training-event-detail-toggle-3428487')).toBeVisible(); // Python with Spyder: Introduction to Data Science
            await expect(
                trainingList.getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail-toggle')),
            ).toBeVisible();
            await expect(
                trainingList.getByTestId(NVIVO_NEXT_STEPS_DROPIN('training-event-detail-toggle')),
            ).toBeVisible();
            await expect(trainingList.getByTestId('training-event-detail-toggle-6190074')).toBeVisible(); // 'UQ R User Group (UQRUG) both online and in person
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437656')).toBeVisible(); // NVivo: Next Steps
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437657')).toBeVisible(); // Introduction to the Unix Shell
            // 6th onward now visible
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437659')).toBeVisible(); // Excel: processing data

            // click the Show more to collapse the displayed events
            await expect(trainingList.getByTestId('training-events-toggle-full-list').first()).toBeVisible();
            await expect(trainingList.getByTestId('training-events-toggle-full-list').first()).toHaveText('Show less');
            await trainingList.getByTestId('training-events-toggle-full-list').first().click();

            // only 5 now visible
            await expect(trainingList.getByTestId('training-event-detail-toggle-3428487')).toBeVisible(); // Python with Spyder: Introduction to Data Science
            await expect(
                trainingList.getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail-toggle')),
            ).toBeVisible();
            await expect(
                trainingList.getByTestId(NVIVO_NEXT_STEPS_DROPIN('training-event-detail-toggle')),
            ).toBeVisible();
            await expect(trainingList.getByTestId('training-event-detail-toggle-6190074')).toBeVisible(); // UQ R User Group (UQRUG) both online and in person
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437656')).toBeVisible(); // NVivo: Next Steps');
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437657')).toBeVisible(); // Introduction to the Unix Shell
            // 6th onward now hidden
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437658')).not.toBeVisible(); // Introduction to Adobe Illustrator');
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437659')).not.toBeVisible(); // Excel: processing data
        });

        test('can hide private events', async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html');
            await page.setViewportSize({ width: 1280, height: 900 });
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();

            await expect(trainingElement.locator('training-list')).toBeVisible();
            const trainingList = trainingElement.locator('training-list');

            await expect(
                trainingList.getByTestId(`training-event-detail-toggle-${PRIVATE_ENDNOTE_DROPIN_EVENT}`),
            ).not.toBeVisible(); // Endnote - Drop in - an event that is private, but is for the hospital, so it is hidden

            // click the Show more to expand the displayed events
            await expect(trainingList.getByTestId('training-events-toggle-full-list').first()).toBeVisible();
            await expect(trainingList.getByTestId('training-events-toggle-full-list').first()).toHaveText('Show more');
            await trainingList.getByTestId('training-events-toggle-full-list').first().click();

            await expect(
                trainingList.getByTestId(`training-event-detail-toggle-${PRIVATE_ENDNOTE_DROPIN_EVENT}`),
            ).not.toBeVisible(); // Endnote - Drop in - still hidden as is for hospital
        });

        test('shows a multi day event', async ({ page }) => {
            await page.goto('http://localhost:8080/index.html');

            await expect(page.locator('library-training')).toBeVisible();
            const trainingElement = page.locator('library-training');
            await expect(trainingElement.locator('training-list')).toBeVisible();

            const trainingList = trainingElement.locator('training-list');
            await expect(trainingList.getByTestId('event-dateRange-3462236')).toBeVisible();

            await trainingList.locator('[data-testid="event-dateRange-3462236"]').scrollIntoViewIfNeeded();

            const trainingToggle = trainingList.getByTestId('training-event-detail-toggle-3462236');
            await expect(trainingToggle.getByTestId('event-dateRange-3462236')).toBeVisible();
            await expect(trainingToggle.getByTestId('event-dateRange-3462236')).toContainText('Jun 1');
            await expect(trainingToggle.getByTestId('event-dateRange-3462236')).toContainText('Jun 3');
        });

        test("online events don't reveal the url", async ({ page }) => {
            await page.goto('http://localhost:8080/index.html');

            await expect(page.locator('library-training')).toBeVisible();
            const trainingElement = page.locator('library-training');
            await expect(trainingElement.locator('training-list')).toBeVisible();

            const trainingList = trainingElement.locator('training-list');
            await expect(trainingList.getByTestId(NVIVO_NEXT_STEPS_DROPIN('event-venue'))).toBeVisible();
            await expect(trainingList.getByTestId(NVIVO_NEXT_STEPS_DROPIN('event-venue'))).toContainText(
                'Online, Zoom',
            );
        });
        test('hospital page calls show private events', async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html');

            const hospitalTrainingElement = page.getByTestId('hospital-training');
            await expect(hospitalTrainingElement).toBeVisible();

            const trainingList = hospitalTrainingElement.locator('training-list');
            await expect(trainingList).toBeVisible();

            await expect(
                trainingList.getByTestId(`training-event-detail-toggle-${PRIVATE_ENDNOTE_DROPIN_EVENT}`),
            ).toBeVisible();
            await expect(
                trainingList.getByTestId(`training-event-detail-toggle-${PRIVATE_ENDNOTE_DROPIN_EVENT}`),
            ).toContainText('EndNote - Drop-in');
        });
        test('non-hospital page calls DO NOT show private events', async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html');

            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();

            const trainingList = trainingElement.locator('training-list');
            await expect(trainingList).toBeVisible();

            await expect(
                trainingList.getByTestId(`training-event-detail-toggle-${PRIVATE_ENDNOTE_DROPIN_EVENT}`),
            ).not.toBeVisible();
        });
    });

    test.describe('Details component', () => {
        test.beforeEach(async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html');
            await page.waitForLoadState('networkidle');
        });
        test('loads basic training details', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();

            await expect(trainingElement.locator('training-list')).toBeVisible();
            const trainingList = trainingElement.locator('training-list');

            await expect(trainingList.getByTestId('training-event-detail-toggle-3428487')).toBeVisible();
            await trainingList.getByTestId('training-event-detail-toggle-3428487').click();
            await expect(trainingList.getByTestId('training-event-detail-3428487')).toBeVisible();

            const trainingDetail = trainingList.getByTestId('training-event-detail-3428487');
            await expect(trainingDetail.getByTestId('training-details-location-details')).toBeVisible();
            await expect(trainingDetail.getByTestId('training-details-location-details')).toHaveText('Online, Zoom');
        });

        test('the places remaining text is always correct', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-list')).toBeVisible();

            const trainingList = trainingElement.locator('training-list');
            await trainingList.getByTestId(NVIVO_NEXT_STEPS_DROPIN('training-event-detail-toggle')).click(); // open detail item
            await expect(trainingList.getByTestId(NVIVO_NEXT_STEPS_DROPIN('training-event-detail'))).toBeVisible();
            const trainingDetailElement1 = trainingList.getByTestId(
                NVIVO_NEXT_STEPS_DROPIN('training-event-detail-content'),
            );
            await expect(trainingDetailElement1.locator('#bookingText')).toHaveText('Booking is required');
            await trainingList.getByTestId(NVIVO_NEXT_STEPS_DROPIN('training-event-detail-toggle')).click(); // close detail item

            await trainingList
                .getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail-toggle'))
                .click(); // open detail item
            await expect(
                trainingList.getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail')),
            ).toBeVisible();
            const trainingDetailElement2 = trainingList.getByTestId(
                EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail-content'),
            );
            await expect(trainingDetailElement2.locator('#bookingText')).toHaveText(
                'Class is full. Register for waitlist',
            );
            await trainingList
                .getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail-toggle'))
                .click(); // close detail item

            await trainingList.getByTestId('training-event-detail-toggle-3428487').click(); // open detail item
            await expect(trainingList.getByTestId('training-event-detail-3428487')).toBeVisible();
            const trainingDetailElement3 = trainingList.getByTestId('training-event-detail-content-3428487');
            await expect(trainingDetailElement3.locator('#bookingText')).toHaveText('Places still available');
        });

        test('has correct details for em user with st lucia training and non-booking course', async ({ page }) => {
            await page.setViewportSize({ width: 1280, height: 900 });
            await expect(
                page.locator('training-detail[data-testid="training-event-detail-content-2824657"]'),
            ).toBeVisible();
            const trainingElement = page.locator(
                'training-detail[data-testid="training-event-detail-content-2824657"]',
            );
            await expect(
                trainingElement.getByText(/At the end of this session, class participants will be able to/).first(),
            ).toBeVisible();
            await expect(trainingElement.getByText(/Tuesday 24 November 2020/).first()).toBeVisible();
            await expect(trainingElement.getByText(/10am/).first()).toBeVisible();
            await expect(trainingElement.getByText(/11\.30am/).first()).toBeVisible();
            await expect(trainingElement.getByText(/St Lucia, Duhig Tower \(2\), 02-D501/).first()).toBeVisible();
            await expect(trainingElement.getByTestId('training-details-location-details').locator('a')).toHaveAttribute(
                'href',
                'https://maps.uq.edu.au/?zoom=19&campusId=406&lat=-27.4966319&lng=153.0144148&zLevel=1',
            );
            await expect(trainingElement.getByText(/Booking is not required/).first()).toBeVisible();
        });

        test('has correct details for uq user with toowoomba training and bookable course can visit studenthub', async ({
            page,
            context,
        }) => {
            // button click takes us to studenthub
            await context.route('https://studenthub.uq.edu.au/**', async (route) => {
                await route.fulfill({
                    body: `studenthub loaded 1`,
                });
            });

            await expect(
                page.locator(
                    'div[data-testid="detail-unit-test"] training-detail[data-testid="training-event-detail-content-3455330"]',
                ),
            ).toBeVisible();
            const trainingElement = page.locator(
                'div[data-testid="detail-unit-test"] training-detail[data-testid="training-event-detail-content-3455330"]',
            );

            await expect(trainingElement.getByText(/Toowoomba Rural Clinic/).first()).toBeVisible();
            await expect(trainingElement.getByTestId('training-details-location-details').locator('a')).toHaveAttribute(
                'href',
                'https://www.google.com/maps/search/?api=1&query=Toowoomba%20Rural%20Clinical%20School%2C%20152%20West%20Street%2C%20South%20Toowoomba%20QLD%2C%20Australia',
            );
            await expect(trainingElement.getByText(/Places still available/).first()).toBeVisible();

            await expect(trainingElement.getByTestId('training-details-book-training-button')).toBeVisible();
            const bookTrainingButton = trainingElement.getByTestId('training-details-book-training-button');
            const pagePromise = context.waitForEvent('page');
            await bookTrainingButton.click();

            const newPage = await pagePromise;
            await newPage.waitForLoadState('networkidle');
            const bodyText = await newPage.locator('body').textContent();
            expect(bodyText).toContain('studenthub loaded 1');
        });

        test('has correct details for logged out user with unidentifiable location and full course', async ({
            page,
            context,
        }) => {
            // button click takes us to studenthub
            await context.route('https://studenthub.uq.edu.au/**', async (route) => {
                await route.fulfill({
                    body: `studenthub loaded 2`,
                });
            });

            await expect(
                page.locator('training-detail[data-testid="training-event-detail-content-3455331"]'),
            ).toBeVisible();
            const trainingElement = page.locator(
                'training-detail[data-testid="training-event-detail-content-3455331"]',
            );

            await expect(
                trainingElement.getByTestId('training-details-location-details').filter({ hasText: 'Townsville' }),
            ).toBeVisible();
            await expect(
                trainingElement.getByTestId('training-details-location-details').locator('a'),
            ).not.toBeVisible();
            await expect(
                trainingElement
                    .getByTestId('training-details-booking-text')
                    .filter({ hasText: 'Class is full. Register for waitlist' }),
            ).toBeVisible();
            await expect(trainingElement.getByTestId('training-details-book-training-button')).toBeVisible();
            const pagePromise = context.waitForEvent('page');
            await trainingElement.getByTestId('training-details-book-training-button').click();

            const newPage = await pagePromise;
            await newPage.waitForLoadState('networkidle');
            const bodyText = await newPage.locator('body').textContent();
            expect(bodyText).toContain('studenthub loaded 2');
        });
        test('shows a multi day event', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-list')).toBeVisible();
            const trainingListElement = trainingElement.locator('training-list');

            await trainingListElement.getByTestId('training-event-detail-toggle-3462236').click();
            await expect(trainingListElement.getByTestId('training-event-detail-content-3462236')).toBeVisible();
            await trainingListElement.getByTestId('training-event-detail-content-3462236').scrollIntoViewIfNeeded();
            const trainingDetail = trainingListElement.getByTestId('training-event-detail-content-3462236');
            await expect(trainingDetail.getByText(/Online, Zoom/).first()).toBeVisible();
            await expect(trainingDetail.getByTestId('training-details-full-date')).toBeVisible();
            await expect(trainingDetail.getByTestId('training-details-full-date')).toBeVisible();
            await expect(trainingDetail.getByText(/Tuesday 1 June 2021 - Thursday 3 June 2021/).first()).toBeVisible();
            await expect(trainingDetail.getByTestId('training-details-start-time')).toBeVisible();
            await expect(trainingDetail.getByTestId('training-details-start-time')).toBeVisible();
            await expect(trainingDetail.getByText(/10am/).first()).toBeVisible();
            await expect(trainingDetail.getByTestId('training-details-end-time')).toBeVisible();
            await expect(trainingDetail.getByTestId('training-details-end-time')).toBeVisible();
            await expect(trainingDetail.getByText(/4pm/).first()).toBeVisible();
        });

        test("online events don't reveal the url", async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-list')).toBeVisible();

            const trainingList = trainingElement.locator('training-list');
            await trainingList.getByTestId(NVIVO_NEXT_STEPS_DROPIN('training-event-detail-toggle')).click(); // open detail item
            await expect(trainingList.getByTestId(NVIVO_NEXT_STEPS_DROPIN('training-event-detail'))).toBeVisible();

            await trainingList
                .getByTestId(NVIVO_NEXT_STEPS_DROPIN('training-event-detail'))
                .getByTestId('training-details-location-details')
                .scrollIntoViewIfNeeded();
            await expect(
                trainingList
                    .getByTestId(NVIVO_NEXT_STEPS_DROPIN('training-event-detail'))
                    .getByTestId('training-details-location-details'),
            ).toBeVisible();
            await expect(
                trainingList
                    .getByTestId(NVIVO_NEXT_STEPS_DROPIN('training-event-detail'))
                    .getByTestId('training-details-location-details'),
            ).toContainText('Online, Zoom');
        });

        test('offline events show a map link', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-list')).toBeVisible();

            const trainingList = trainingElement.locator('training-list');
            await trainingList
                .getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail-toggle'))
                .click(); // open detail item
            await expect(
                trainingList.getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail')),
            ).toBeVisible();

            await trainingList
                .getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail'))
                .getByTestId('training-details-location-details')
                .scrollIntoViewIfNeeded();
            await expect(
                trainingList
                    .getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail'))
                    .getByTestId('training-details-location-details'),
            ).toBeVisible();
            await expect(
                trainingList
                    .getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail'))
                    .getByTestId('training-details-location-details')
                    .locator('a'),
            ).toContainText('St Lucia, Duhig Tower (2), 02-D501');
        });

        test('Correct error shows when an empty result is return by Training api', async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html?user=emptyUser');
            await page.setViewportSize({ width: 1280, height: 900 });
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();

            await expect(trainingElement.filter({ hasText: 'No classes scheduled; check back soon.' })).toBeVisible();
        });

        test('Correct error shows when Training api doesnt load', async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html?user=errorUser');
            await page.setViewportSize({ width: 1280, height: 900 });
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(
                trainingElement.filter({
                    hasText: 'Something went wrong. Please refresh the page to see upcoming courses.',
                }),
            ).toBeVisible();
        });
    });

    test.describe('Training filters', () => {
        test.beforeEach(async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html');
            await page.setViewportSize({ width: 1300, height: 1000 });
        });
        test('Training filter is accessible', async ({ page }) => {
            await expect(page.locator('library-training[data-testid="test-with-filter"]')).toBeVisible();

            const trainingFilterElement = page.locator('training-filter[id="unwrappedFilter"]');
            await expect(trainingFilterElement.filter({ hasText: 'Filter events' })).toBeVisible();
            await expect(trainingFilterElement.filter({ hasText: 'By keyword' })).toBeVisible();
            await expect(trainingFilterElement.filter({ hasText: 'By location' })).toBeVisible();
            await expect(trainingFilterElement.filter({ hasText: 'By week' })).toBeVisible();

            await page.waitForTimeout(1000);
            await assertAccessibility(page, 'training-filter[id="unwrappedFilter"]');
        });
        test('user can select a chip and it will filter correctly, simple example', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-list')).toBeVisible();
            const trainingListElement = trainingElement.locator('training-list');
            const trainingFilterElement = trainingElement.locator('training-filter');

            await expect(trainingListElement.locator('h4').first()).toContainText(
                'Python with Spyder: Introduction to Data Science',
            );

            // this test is dependent on the chips currently in the system
            await trainingFilterElement.getByText(/Excel/).first().click();

            await expect(trainingListElement.locator('h4').first()).toContainText('Excel: processing data');
        });
        test('user can enter a type as a keyword and it will show all events in that type', async ({ page }) => {
            const NUMBER_ENTRIES_IN_PUBLISHING_RESEARCH = 16;

            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();
            const trainingFilter = trainingElement.locator('training-filter');
            await expect(trainingElement.locator('training-list')).toBeVisible();
            const trainingList = trainingElement.locator('training-list');

            // click the Show more to expand the displayed events
            await expect(trainingList.getByTestId('training-events-toggle-full-list').first()).toBeVisible();
            await expect(trainingList.getByTestId('training-events-toggle-full-list').first()).toHaveText('Show more');
            await trainingList.getByTestId('training-events-toggle-full-list').first().click();

            // initially all entries show, with "Publishing and Research Management" being the #3 block (with ID "-2")
            await expect
                .poll(async () => trainingList.getByTestId('training-event-category-2').locator(':scope > div').count())
                .toEqual(NUMBER_ENTRIES_IN_PUBLISHING_RESEARCH);

            // enter "publishing and Research Management" as a keyword, intending to check the type is matched (this auto-collapses the show-more)
            await trainingFilter
                .getByTestId('training-filter-keyword-entry')
                .pressSequentially('publishing and Research Management');
            await expect(trainingFilter.getByTestId('training-filter-keyword-entry')).toHaveValue(
                // the name of the section of interest
                'publishing and Research Management',
            );

            // click the Show more to expand the displayed events
            await expect(trainingList.getByTestId('training-events-toggle-full-list').first()).toBeVisible();
            await expect(trainingList.getByTestId('training-events-toggle-full-list').first()).toHaveText('Show more');
            await trainingList.getByTestId('training-events-toggle-full-list').first().click();

            // we still have all the entries show, because the type is tested
            // (it is the only one that shows, so its ID changes to '-0')
            await expect
                .poll(async () => trainingList.getByTestId('training-event-category-0').locator(':scope > div').count())
                .toEqual(NUMBER_ENTRIES_IN_PUBLISHING_RESEARCH);
        });
        test('user can select a chip and it will filter correctly, example with space to remove', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-list')).toBeVisible();
            const trainingListElement = trainingElement.locator('training-list');
            const trainingFilterElement = trainingElement.locator('training-filter');

            // currently the first child is a Python event
            await expect(
                trainingListElement.getByTestId('training-event-category-0').locator('h4').first(),
            ).toContainText('Python with Spyder: Introduction to Data Science');

            // this test is dependent on the chips currently in the system
            await trainingFilterElement
                .getByTestId('training-filter-popular-events-creating-a-structured-thesis')
                .click();

            // after choosing a chip, the first event has changed
            await expect(
                trainingListElement.getByTestId('training-event-category-0').locator('h4').first(),
            ).toContainText('Word: Creating a Structured Thesis (CaST)');
        });
        test('user can enter a keyword', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();

            const trainingFilter = trainingElement.locator('training-filter');
            await trainingFilter.getByTestId('training-filter-keyword-entry').pressSequentially('excel');
            await expect(trainingFilter.getByTestId('training-filter-keyword-entry')).toHaveValue('excel');
            // the placeholder has moved up, proxied by "color has changed"
            await expect(trainingFilter.getByTestId('training-filter-keyword-label')).toHaveCSS('color', uqpurple);
            await expect(page.url()).toEqual(
                'http://localhost:8080/index-training.html#keyword=excel;location=;weekstart=',
            );

            // the user can use the escape key to clear the input field
            await page.keyboard.press('Escape');
            await expect(trainingElement.getByTestId('training-filter-keyword-entry')).toHaveValue('');
            await expect(page.url()).toEqual('http://localhost:8080/index-training.html#keyword=;location=;weekstart=');
        });
        test('user can search for a term that is only in the summary', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();

            const trainingFilter = trainingElement.locator('training-filter');
            await trainingFilter.getByTestId('training-filter-keyword-entry').pressSequentially('introductory');
            await expect(trainingFilter.getByTestId('training-filter-keyword-entry')).toHaveValue('introductory');
            const trainingList = trainingElement.locator('training-list');
            // this event would not be visible if it weren't checking the summary - the keyword is only in the summary
            await expect(trainingList.getByTestId('training-event-detail-toggle-3428487')).toBeVisible(); // Python with Spyder: Introduction to Data Science has 'introductory'
            // sanity check:
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437655')).not.toBeVisible(); // Premiere Pro: Video Editing Basics doesn't have 'introductory' anywhere
        });
        test('user can search for a term that is only in the details', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();

            const trainingFilter = trainingElement.locator('training-filter');
            await trainingFilter.getByTestId('training-filter-keyword-entry').pressSequentially('workspace');
            await expect(trainingFilter.getByTestId('training-filter-keyword-entry')).toHaveValue('workspace');
            const trainingList = trainingElement.locator('training-list');
            // this event would not be visible if it weren't checking the details - the keyword is only in the details
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437655')).toBeVisible(); // Premiere Pro: Video Editing Basics has 'workspace'
            // sanity check:
            await expect(trainingList.getByTestId('training-event-detail-toggle-3428487')).not.toBeVisible(); // Python with Spyder: Introduction to Data Science doesn't have 'workspace' anywhere
        });
        test('user can search for a term that is only in the name', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();

            const trainingFilter = trainingElement.locator('training-filter');
            await trainingFilter.getByTestId('training-filter-keyword-entry').pressSequentially('extraword');
            await expect(trainingFilter.getByTestId('training-filter-keyword-entry')).toHaveValue('extraword');
            const trainingList = trainingElement.locator('training-list');
            // this event would not be visible if it weren't checking the name - the keyword is only in the name
            await expect(trainingList.getByTestId('training-event-detail-toggle-3428493')).toBeVisible(); // Python data transformation and visualisation with pandas extraword has 'extraword'
            // sanity check:
            await expect(trainingList.getByTestId('training-event-detail-toggle-3428487')).not.toBeVisible(); // Python with Spyder: Introduction to Data Science doesn't have 'extraword' anywhere
        });
        test('user can select a campus', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');

            await expect(trainingElement.locator('training-filter')).toBeVisible();
            await trainingElement.getByTestId('training-filter-location-label').click();
            await trainingElement.getByTestId('training-filter-location-select-2').click();
            await expect(trainingElement.getByText(/St Lucia/).first()).toBeVisible();

            // the placeholder has moved up, proxied by "color has changed"
            await expect(trainingElement.getByTestId('training-filter-location-label')).toHaveCSS('color', uqpurple);
            await expect(page.url()).toEqual(
                'http://localhost:8080/index-training.html#keyword=;location=St%2520Lucia;weekstart=',
            );

            await trainingElement.getByTestId('training-filter-location-label').click();
            await trainingElement.getByTestId('training-filter-location-select-0').click();
            await expect(trainingElement.getByText(/All locations/).first()).toBeVisible();

            // the placeholder has moved up, proxied by "color has changed"
            await expect(trainingElement.getByTestId('training-filter-location-label')).toHaveCSS('color', uqpurple);
            await expect(page.url()).toEqual(
                'http://localhost:8080/index-training.html#keyword=;location=all;weekstart=',
            );
        });
        test('an event that is run both online and in person appears for both online and specific campus filter selection', async ({
            page,
        }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            const trainingList = trainingElement.locator('training-list');

            // initially
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437655')).toBeVisible(); // Premiere Pro: Video Editing Basics
            await expect(trainingList.getByTestId('training-event-detail-toggle-6190074')).toBeVisible(); // UQ R User Group (UQRUG) both online and in person

            // filter by "online"
            await trainingElement.getByTestId('training-filter-location-label').click();
            await trainingElement.getByTestId('training-filter-location-select-1').click();
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437655')).not.toBeVisible(); // Premiere Pro: Video Editing Basics
            await expect(trainingList.getByTestId('training-event-detail-toggle-6190074')).toBeVisible(); // UQ R User Group (UQRUG) both online and in person

            // filter by "st lucia"
            await trainingElement.getByTestId('training-filter-location-label').click();
            await trainingElement.getByTestId('training-filter-location-select-2').click();
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437655')).toBeVisible(); // Premiere Pro: Video Editing Basics
            await expect(trainingList.getByTestId('training-event-detail-toggle-6190074')).toBeVisible(); // UQ R User Group (UQRUG) both online and in person
        });
        test('Online events show when Online campus filter is selected', async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html#keyword=;location=;weekstart=');

            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();

            // event "NVivo Next Steps" is an online event & is visible
            await expect(trainingElement.getByTestId(NVIVO_NEXT_STEPS_DROPIN('event-venue'))).toBeVisible();
            await expect(trainingElement.getByTestId(NVIVO_NEXT_STEPS_DROPIN('event-venue'))).toHaveText(
                'Online, Zoom',
            );

            // event "UPremiere Pro: Video Editing Basics" is an on-campus event & is visible
            await expect(
                trainingElement.getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('event-venue')),
            ).toBeVisible();
            await expect(
                trainingElement.getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('event-venue')),
            ).toContainText('St Lucia');

            // select to show online only events
            await trainingElement.getByTestId('training-filter-location-label').click();
            await trainingElement.getByTestId('training-filter-location-select-1').click();

            // events show and hide appropriately after filtering for online-only events
            await expect(
                trainingElement.getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('event-venue')),
            ).not.toBeVisible();

            await expect(trainingElement.getByTestId(NVIVO_NEXT_STEPS_DROPIN('event-venue'))).toBeVisible();
            await expect(trainingElement.getByTestId(NVIVO_NEXT_STEPS_DROPIN('event-venue'))).toHaveText(
                'Online, Zoom',
            );
        });
        test('user can clear campus selector field', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement.locator('training-filter')).toBeVisible();

            const trainingFilterElement = trainingElement.locator('training-filter');

            await trainingFilterElement.getByTestId('training-filter-location-label').click();
            await expect(
                trainingFilterElement.getByTestId('training-filter-location-list').locator('button'),
            ).toHaveCount(3);

            // a click elsewhere closes the dropdown
            await page.getByTestId('random-page-element').click();
            await expect(trainingFilterElement.getByTestId('training-filter-location-list')).toHaveClass(/hidden/);
            await expect(trainingFilterElement.getByTestId('training-filter-location-list')).not.toBeVisible();
        });

        test('user can select a week', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement.locator('training-filter')).toBeVisible();
            const trainingFilter = trainingElement.locator('training-filter');
            const trainingList = trainingElement.locator('training-list');

            // open the Week selector
            await trainingFilter.getByTestId('training-filter-week-label').click();

            // Choose the first item, "All available"
            await trainingFilter.getByTestId('training-filter-select-week-0').click();
            await expect(trainingFilter.getByTestId('training-filter-week-container')).toHaveText(/All available/);
            // the placeholder has moved up, proxied by "color has changed"
            await expect(trainingFilter.getByTestId('training-filter-week-label')).toHaveCSS('color', uqpurple);
            await expect(page.url()).toEqual(
                'http://localhost:8080/index-training.html#keyword=;location=;weekstart=all',
            );

            await expect(trainingList).toBeVisible();
            // Software
            await expect(trainingList.getByTestId('training-event-detail-toggle-3428487')).toBeVisible();
            await expect(
                trainingList.getByText(/Python with Spyder: Introduction to Data Science/).first(),
            ).toBeVisible();
            await expect(
                trainingList.getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail-toggle')),
            ).toBeVisible();
            await expect(trainingList.getByText(/Premiere Pro: Video Editing Basics/).first()).toBeVisible();
            await expect(
                trainingList.getByTestId(NVIVO_NEXT_STEPS_DROPIN('training-event-detail-toggle')),
            ).toBeVisible();
            await expect(trainingList.getByTestId('training-event-detail-toggle-6190074')).toBeVisible();
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437656')).toBeVisible();
            await expect(trainingList.getByText(/NVivo: Next Steps/).first()).toBeVisible();

            // Practical Help
            await expect(trainingList.getByTestId('training-event-detail-toggle-3462236')).toBeVisible();
            await expect(trainingElement.getByTestId('training-event-detail-toggle-3462236')).toBeVisible();
            await expect(
                trainingList.getByText(/Preparing to use an online invigilated\/supervised examination/).first(),
            ).toBeVisible();

            // Publishing and Research Management
            await expect(trainingList.getByTestId('training-event-detail-toggle-3411674')).toBeVisible();
            await expect(trainingList.getByTestId('training-event-detail-toggle-3411674')).toBeVisible();
            await expect(trainingList.getByText(/Managing sensitive data/).first()).toBeVisible();
            await expect(trainingList.getByTestId('training-event-detail-toggle-3450085')).toBeVisible();
            await expect(trainingList.getByText(/Publishing your datasets with UQRDM/).first()).toBeVisible();
            await expect(trainingList.getByTestId('training-event-detail-toggle-2891495')).toBeVisible();
            await expect(
                trainingList.getByText(/Introduction to Digital Research Notebook \(LabArchives\)/).first(),
            ).toBeVisible();
            await expect(trainingList.getByTestId('training-event-detail-toggle-2890738')).toBeVisible();
            await expect(
                trainingList
                    .getByText(/UQRDM for research students - how to use it to help with managing research data/)
                    .first(),
            ).toBeVisible();
            await expect(trainingList.getByTestId('training-event-detail-toggle-3415855')).toBeVisible();
            await expect(trainingList.getByText(/UQRDM Q&A session/).first()).toBeVisible();

            await expect(trainingElement.locator('training-filter')).toBeVisible();

            await trainingFilter.getByTestId('training-filter-week-label').click();
            await trainingFilter.locator('[data-testid="training-filter-select-week-12"]').click();
            await expect(trainingFilter.getByTestId('training-filter-week-container')).toHaveText(/11 Aug - 17 Aug /);

            // the dropdown placeholder text has moved up, proxied by "color has changed"
            await expect(trainingFilter.getByTestId('training-filter-week-label')).toHaveCSS('color', uqpurple);

            await expect(trainingList).toBeVisible();

            // no events show for this date range
            await expect(trainingElement.getByTestId('training-list')).toBeVisible();
            await expect(trainingElement.getByTestId('training-list')).toBeEmpty();

            // show that changing dates shows the right items
            await expect(trainingElement.locator('training-filter')).toBeVisible();

            await expect(page.url()).toEqual(
                'http://localhost:8080/index-training.html#keyword=;location=;weekstart=2021-08-11',
            );

            await expect(trainingElement.locator('training-filter')).toBeVisible();

            // open the week selector again
            await trainingFilter.getByTestId('training-filter-week-label').click();

            // choose week 4
            await trainingFilter.getByTestId('training-filter-select-week-4').click();
            await expect(trainingFilter.getByTestId('training-filter-week-container')).toHaveText(/16 June - 22 June/);

            await expect(trainingList).toBeVisible();

            // first 5 in Software appear
            await expect(trainingElement.getByTestId('training-event-detail-toggle-3449988')).toBeVisible();
            await expect(trainingElement.getByText(/Excel: Charting/).first()).toBeVisible();
            await expect(trainingElement.getByTestId('training-event-detail-toggle-3449984')).toBeVisible();
            await expect(trainingElement.getByText(/PowerPoint workshop/).first()).toBeVisible();
            await expect(trainingElement.getByTestId('training-event-detail-toggle-3449989')).toBeVisible();
            await expect(trainingElement.getByText(/Audacity: introduction to audio editing/).first()).toBeVisible();
            await expect(trainingElement.getByTestId('training-event-detail-toggle-3449983')).toBeVisible();
            await expect(
                trainingElement.getByText(/R data visualisation with RStudio and ggplot2: intermediate/).first(),
            ).toBeVisible();
            await expect(trainingElement.getByTestId('training-event-detail-toggle-3449990')).toBeVisible();
            await expect(trainingElement.getByText(/Excel: Introduction to Spreadsheets/).first()).toBeVisible();
            // many hidden
            await expect(trainingElement.getByTestId('training-event-detail-toggle-3450064')).not.toBeVisible();
            await expect(trainingElement.getByTestId('training-event-detail-toggle-3450066')).not.toBeVisible();
            await expect(trainingElement.getByTestId('training-event-detail-toggle-3428487')).not.toBeVisible(); // Python with Spyder: Introduction to Data Science
            await expect(
                trainingElement.getByTestId(EVENT_PREMIER_PRO_VIDEO_EDITING_BASICS('training-event-detail-toggle')),
            ).not.toBeVisible(); // 'Premiere Pro: Video Editing Basics');
            await expect(
                trainingElement.getByTestId(NVIVO_NEXT_STEPS_DROPIN('training-event-detail-toggle')),
            ).not.toBeVisible(); // 'UQ R User Group (UQRUG)');
            await expect(trainingElement.getByTestId('training-event-detail-toggle-3437656')).not.toBeVisible(); // 'NVivo: Next Steps');
            await expect(trainingElement.getByTestId('training-event-detail-toggle-3437658')).not.toBeVisible(); // 'Introduction to Adobe Illustrator');

            await expect(trainingElement.getByTestId('training-event-detail-toggle-3462236')).not.toBeVisible(); // 'Preparing to use an online invigilated/supervised examination');
            await expect(trainingElement.getByTestId('training-event-detail-toggle-3411674')).not.toBeVisible(); // 'Managing sensitive data');
            await expect(trainingElement.getByTestId('training-event-detail-toggle-3450085')).not.toBeVisible(); // 'Publishing your datasets with UQRDM');

            // 1 in Publishing and Research Management section visible
            await expect(trainingElement.getByTestId('training-event-detail-toggle-2891495')).toBeVisible(); // 'Introduction to Digital Research Notebook (LabArchives)
        });
        test('user can clear week selector field', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();

            const trainingFilter = trainingElement.locator('training-filter');
            await trainingFilter.getByTestId('training-filter-week-label').click();
            await expect(trainingFilter.getByTestId('training-filter-week-list')).not.toHaveClass(/hidden/);
            await expect
                .poll(async () => trainingFilter.getByTestId('training-filter-week-list').locator('button').count())
                .toBe(15);

            // click somewhere on the page outside the week type dropdown
            await page.getByTestId('random-page-element').click();
            await expect(page.locator('library-training[data-testid="test-with-filter"]')).toBeVisible();
            await expect(trainingFilter.getByTestId('training-filter-week-list')).toHaveClass(/hidden/);
        });
        test('user can select multiple elements', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();
            const trainingFilterElement = trainingElement.locator('training-filter');

            // the two dropdowns don't stay open at the same time
            await expect(trainingFilterElement.getByTestId('training-filter-week-label')).toBeVisible();
            await trainingFilterElement.getByTestId('training-filter-week-label').click(); // open the week list
            await expect(trainingFilterElement.getByTestId('training-filter-select-week-0')).toBeVisible(); // week list shows
            await expect(trainingFilterElement.getByTestId('training-filter-location-select-0')).not.toBeVisible(); // campus list is closed
            await trainingFilterElement.getByTestId('training-filter-location-label').click(); // open the campus list
            await expect(trainingFilterElement.getByTestId('training-filter-location-select-0')).toBeVisible(); // campus list is open
            await expect(trainingFilterElement.getByTestId('training-filter-select-week-0')).not.toBeVisible(); // week list has closed
            await trainingFilterElement.getByTestId('training-filter-week-label').click(); // reopen the week list
            await expect(trainingFilterElement.getByTestId('training-filter-select-week-0')).toBeVisible(); // campus list has closed
            await expect(trainingFilterElement.getByTestId('training-filter-location-select-0')).not.toBeVisible(); // week list is open

            await trainingFilterElement.getByTestId('training-filter-select-week-0').click(); // select a week for the next step of the test
            await trainingFilterElement.getByTestId('training-filter-location-label').click();
            await trainingFilterElement.getByTestId('training-filter-location-select-0').click();
            await trainingFilterElement.getByTestId('training-filter-popular-events-excel').click();
            await expect(page.url()).toEqual(
                'http://localhost:8080/index-training.html#keyword=Excel;location=all;weekstart=all',
            );
        });
        test('user can clear other fields', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();

            const trainingFilter = trainingElement.locator('training-filter');
            await trainingFilter.getByTestId('training-filter-popular-events-excel').click();
            await expect(page.url()).toEqual(
                'http://localhost:8080/index-training.html#keyword=Excel;location=;weekstart=',
            );
            await trainingFilter.locator('[data-testid="training-filter-clear-keyword"]').click();
            await expect(page.url()).toEqual('http://localhost:8080/index-training.html#keyword=;location=;weekstart=');
        });
        test('uses url parameters', async ({ page }) => {
            // what we get with nothing in the url
            await page.goto('http://localhost:8080/index-training.html#keyword=;location=;weekstart=');

            const trainingList = page.getByTestId('test-with-filter');
            await expect(trainingList.getByTestId('training-event-detail-toggle-3428487')).toBeVisible(); // Python with Spyder: Introduction to Data Science

            // what we get when the url restricts campus

            await page.goto('http://localhost:8080/index-training.html#keyword=;location=St%2520Lucia;weekstart=');
            const trainingList2 = page.getByTestId('test-with-filter');
            await expect(trainingList2.getByTestId('training-event-detail-toggle-3428487')).not.toBeVisible(); // Python with Spyder: Introduction to Data Science}
        });

        test('restores the keyword from the URL on page load', async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html#keyword=Excel;location=;weekstart=');

            const trainingElement = page.getByTestId('test-with-filter');
            const trainingList = trainingElement.locator('training-list');

            await expect(trainingList.getByTestId('training-event-detail-toggle-3428487')).not.toBeVisible();
            await expect(trainingList.getByTestId('training-event-detail-toggle-3437659')).toBeVisible();
            await expect(page).toHaveURL(/#keyword=Excel;location=;weekstart=$/);
        });

        test('restores valid location and week selections from the URL', async ({ page }) => {
            await page.goto(
                'http://localhost:8080/index-training.html#keyword=;location=St%2520Lucia;weekstart=2021-06-16',
            );

            const trainingElement = page.getByTestId('test-with-filter');
            const trainingList = trainingElement.locator('training-list');

            // Audacity: introduction to audio editing - St Lucia and 2021-06-17T03:00:00.000Z
            await expect(trainingList.getByTestId('training-event-detail-toggle-3449989')).toBeVisible();
            // Python with Spyder: Introduction to Data Science - Online
            await expect(trainingList.getByTestId('training-event-detail-toggle-3428487')).not.toBeVisible();
            // Premiere Pro: Video Editing Basics - 2021-05-30T23:30:00.000Z
            await expect(trainingList.getByTestId('training-event-detail-toggle-3637655')).not.toBeVisible();
        });

        test('clears invalid location and week values and removes unknown URL parameters', async ({ browser }) => {
            const context = await browser.newContext();
            const page = await context.newPage();

            await page.goto(
                'http://localhost:8080/index-training.html#keyword=Excel;location=not-a-campus;weekstart=2099-01-01;unexpected=value',
            );

            const trainingElement = page.getByTestId('test-with-filter');
            const trainingList = trainingElement.locator('training-list');

            // The invalid location and week are ignored, so the keyword filter still applies.
            await expect(trainingList.getByTestId('training-event-detail-toggle-3428487')).not.toBeVisible(); // Python with Spyder

            await expect(trainingList.getByTestId('training-event-detail-toggle-3437659')).toBeVisible(); // Excel event

            await expect(page).toHaveURL(/#keyword=Excel;location=;weekstart=$/);
        });

        test('sends to GTM', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();

            const trainingFilter = trainingElement.locator('training-filter');
            await expect(trainingFilter.getByTestId('training-filter-keyword-entry')).toBeVisible();

            const dataFromDataLayer = await page.evaluate(() => {
                return window.dataLayer;
            });
            await expect(dataFromDataLayer).toEqual(undefined);

            await trainingFilter.getByTestId('training-filter-keyword-entry').pressSequentially('excel');
            // await
            expect(page.url()).toEqual('http://localhost:8080/index-training.html#keyword=excel;location=;weekstart=');

            // click away from the keyword input field, as that is when we send the keyword
            await page.getByTestId('random-page-element').click();

            const dataFromDataLayer1 = await page.evaluate(() => {
                return window.dataLayer;
            });
            await expect(dataFromDataLayer1?.length).toEqual(1);
        });
    });

    test.describe('Filter component keyboard navigation', () => {
        test.beforeEach(async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html');
        });
        test('the user can use the keyboard to navigate the keyword field', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();
            {
                const trainingFilter = trainingElement.locator('training-filter');

                // can clear text with the escape key
                await expect(trainingFilter.getByTestId('training-filter-keyword-entry')).toBeVisible();

                let keyword = 'e';
                await trainingFilter.getByTestId('training-filter-keyword-entry').pressSequentially(keyword);
                await expect(page.url()).toEqual(
                    `http://localhost:8080/index-training.html#keyword=${keyword};location=;weekstart=`,
                );

                await page.keyboard.press('Escape');
                await expect(page.url()).toEqual(
                    'http://localhost:8080/index-training.html#keyword=;location=;weekstart=',
                );
            }
        });
        test('the user can tab from the keyword entry field to the keyword clear button', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();
            {
                const trainingFilter = trainingElement.locator('training-filter');

                // can clear text with 'enter' click on the clear button
                await expect(trainingFilter.getByTestId('training-filter-keyword-entry')).toBeVisible();
                await trainingFilter.getByTestId('training-filter-keyword-entry').focus();

                await page.keyboard.press('Tab');
                await expect(trainingFilter.getByTestId('training-filter-clear-keyword')).toBeFocused();
            }
        });
        test('the user can use the keyboard for the keyword clear button', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();
            const trainingFilter = trainingElement.locator('training-filter');
            await expect(page.url()).toEqual('http://localhost:8080/index-training.html#keyword=;location=;weekstart=');

            await trainingFilter.getByTestId('training-filter-keyword-entry').pressSequentially('e');
            await expect(page.url()).toEqual(
                'http://localhost:8080/index-training.html#keyword=e;location=;weekstart=',
            );

            // can clear text with 'enter' click on the clear button
            await trainingFilter.getByTestId('training-filter-clear-keyword').focus();
            await page.keyboard.press('Enter');
            await expect(page.url()).toEqual('http://localhost:8080/index-training.html#keyword=;location=;weekstart=');
        });
        test('the user can tab from the keyword to the campus dropdown', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();
            const trainingFilter = trainingElement.locator('training-filter');
            await trainingFilter.getByTestId('training-filter-clear-keyword').focus();

            // tabs to next field
            await page.keyboard.press('Tab');
            await expect(trainingFilter.getByTestId('training-filter-location-container').first()).toBeFocused();

            await expect(trainingFilter.getByTestId('training-filter-location-select-0')).not.toBeVisible();
            await page.keyboard.press('Enter');
            await expect(trainingFilter.getByTestId('training-filter-location-select-0')).toBeVisible();

            // back shift to the keyword field to demonstrate back-tab works
            await page.keyboard.press('Shift+Tab');
            await expect(trainingFilter.getByTestId('training-filter-clear-keyword')).toBeFocused();
            // the drop down has closed
            await expect(trainingFilter.getByTestId('training-filter-location-select-0')).not.toBeVisible();
        });
        test('the user can use the keyboard to open and close the campus dropdown ', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();

            const trainingFilter = trainingElement.locator('training-filter');

            await openTheByLocationDropdownByKeyboard(trainingFilter, page);

            // close campus dropdown
            await trainingFilter.getByTestId('training-filter-location-container').focus();
            await page.keyboard.press('Escape');
            await expect(trainingFilter.getByTestId('training-filter-location-list')).toHaveClass(/hidden/);
        });
        test('user can use the arrow keys to navigate up and down the campus dropdown', async ({ page }) => {
            await page.goto('http://localhost:8080/index-training.html');
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement.locator('training-filter')).toBeVisible();
            const trainingFilterElement = trainingElement.locator('training-filter');

            await openTheByLocationDropdownByKeyboard(trainingFilterElement, page);

            // arrow up and down robustly working (its actually easy to muck up the implementation, so maintain, despite it seeming overkill)
            // await trainingFilterElement.getByTestId('training-filter-location-label').focus();
            await page.keyboard.press('ArrowDown');
            await expect(trainingFilterElement.getByTestId('training-filter-location-select-0')).toBeFocused();

            await page.keyboard.press('ArrowDown');
            await expect(trainingFilterElement.getByTestId('training-filter-location-select-1')).toBeFocused();

            await page.keyboard.press('ArrowDown');
            await expect(trainingFilterElement.getByTestId('training-filter-location-select-2')).toBeFocused();

            await page.keyboard.press('ArrowDown');
            // it is circular - we are back to 0
            await expect(trainingFilterElement.getByTestId('training-filter-location-select-0')).toBeFocused();

            await trainingFilterElement.getByTestId('training-filter-location-select-2').focus();

            await page.keyboard.press('ArrowUp');
            await expect(trainingFilterElement.getByTestId('training-filter-location-select-1')).toBeFocused();

            await page.keyboard.press('ArrowUp');
            await expect(trainingFilterElement.getByTestId('training-filter-location-select-0')).toBeFocused();

            await page.keyboard.press('ArrowUp');
            // and we are back on the parent campus button
            await expect(trainingFilterElement.getByTestId('training-filter-location-container')).toBeFocused();

            await page.keyboard.press('ArrowDown');
            await page.keyboard.press('ArrowDown');
            await page.keyboard.press('ArrowDown');
            // we are on the last item
            await expect(trainingFilterElement.getByTestId('training-filter-location-select-2')).toBeFocused();

            // tabbing from the final element takes us to the week dropdown
            await page.keyboard.press('Tab');
            await expect(trainingFilterElement.getByTestId('training-filter-week-container')).toBeFocused();
        });
        test('user can tab from campus dropdown button to week dropdown button', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();

            const trainingFilter = trainingElement.locator('training-filter');
            await expect(trainingFilter.getByTestId('training-filter-location-dropdown')).toBeVisible();
            await trainingFilter.getByTestId('training-filter-location-container').focus();
            // await trainingFilter.getByTestId('training-filter-location-dropdown').waitForTimeout(1500);
            await page.keyboard.press('Tab');
            await expect(trainingFilter.getByTestId('training-filter-week-container')).toBeFocused();
        });
        test('the user can use the keyboard to open and close the week dropdown', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();

            await expect(trainingElement.locator('training-filter')).toBeVisible();
            const trainingFilter = trainingElement.locator('training-filter');

            // a enter-key click on the week parent opens the dropdown
            await expect(trainingFilter.getByTestId('training-filter-week-list')).not.toBeVisible();
            await expect(trainingFilter.getByTestId('training-filter-week-list')).toHaveClass(/hidden/);

            await openTheByWeekDropdown(trainingFilter, page);

            // close week dropdown
            await page.keyboard.press('Escape');
            await expect(trainingFilter.getByTestId('training-filter-week-list')).toHaveClass(/hidden/);
        });
        test('user can use the arrow keys to navigate up and down the week dropdown', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();

            const trainingFilter = trainingElement.locator('training-filter');

            // arrow up and down robustly working(its actually easy to muck this up, so leave it, despite it seeming overkill)
            await openTheByWeekDropdown(trainingFilter, page);

            await trainingFilter.getByTestId('training-filter-week-label').focus();

            await page.keyboard.press('ArrowDown');
            await expect(trainingFilter.getByTestId('training-filter-select-week-0')).toBeFocused();

            await page.keyboard.press('ArrowDown');
            await expect(trainingFilter.getByTestId('training-filter-select-week-1')).toBeFocused();

            await page.keyboard.press('ArrowDown');
            await expect(trainingFilter.getByTestId('training-filter-select-week-2')).toBeFocused();

            await page.keyboard.press('ArrowDown');
            await expect(trainingFilter.getByTestId('training-filter-select-week-3')).toBeFocused();

            await page.keyboard.press('ArrowUp');
            await expect(trainingFilter.getByTestId('training-filter-select-week-2')).toBeFocused();

            await page.keyboard.press('ArrowUp');
            await expect(trainingFilter.getByTestId('training-filter-select-week-1')).toBeFocused();

            await page.keyboard.press('ArrowUp');
            await expect(trainingFilter.getByTestId('training-filter-select-week-0')).toBeFocused();

            await page.keyboard.press('ArrowUp');
            await expect(trainingFilter.getByTestId('training-filter-week-container')).toBeFocused();

            // final entry in dropdown doesn't arrow further
            await trainingFilter.getByTestId('training-filter-select-week-14').focus();
            await page.keyboard.press('ArrowDown');
            await expect(trainingFilter.getByTestId('training-filter-select-week-14')).toBeFocused();
        });
        test('the user can tab and back-tab between week dropdown and location dropdown', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement.locator('training-filter')).toBeVisible();
            const trainingFilterElement = trainingElement.locator('training-filter');

            // put focus on the "clear keyword" 'x' button
            await expect(trainingFilterElement.getByTestId('training-filter-clear-keyword')).toBeVisible();
            await trainingFilterElement.getByTestId('training-filter-clear-keyword').focus();

            // tab to the location dropdown
            await page.keyboard.press('Tab');
            await expect(trainingFilterElement.getByTestId('training-filter-location-container')).toBeFocused();

            // tab to the week dropdown
            await page.keyboard.press('Tab');
            await expect(trainingFilterElement.getByTestId('training-filter-week-container')).toBeFocused();

            // open the week dropdown (so we can test it closes on back tab)
            await expect(trainingFilterElement.getByTestId('training-filter-select-week-0')).not.toBeVisible();
            await page.keyboard.press('Enter');
            await expect(trainingFilterElement.getByTestId('training-filter-select-week-0')).toBeVisible();

            // back-tab from week dropdown to locations dropdown
            const byWeekButton = trainingFilterElement.getByTestId('training-filter-week-dropdown');
            await expect(byWeekButton).toBeVisible();
            await byWeekButton.focus();
            await page.keyboard.press('Shift+Tab');
            await expect(trainingFilterElement.getByTestId('training-filter-location-container')).toBeFocused();

            // the week dropdown closed on back-tab
            await expect(trainingFilterElement.getByTestId('training-filter-select-week-0')).not.toBeVisible();
        });
        test('the user can tab from the week dropdown to the quick links', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();
            await expect(trainingElement.locator('training-filter')).toBeVisible();

            const trainingFilter = trainingElement.locator('training-filter');

            // arrow up and down robustly working(its actually easy to muck this up, so leave it, despite it seeming overkill)
            await openTheByWeekDropdown(trainingFilter, page);

            await trainingFilter.getByTestId('training-filter-select-week-14').focus();

            await page.keyboard.press('Tab');
            // it tabs to the first button in the quicklinks
            await expect(trainingFilter.getByTestId('filter-quicklinks').locator('button').first()).toBeFocused();
        });
        test('user can back tab from the week dropdown button to the campus dropdown button', async ({ page }) => {
            const trainingElement = page.getByTestId('test-with-filter');
            await expect(trainingElement).toBeVisible();

            await expect(trainingElement.locator('training-filter')).toBeVisible();
            const trainingFilter = trainingElement.locator('training-filter');

            await expect(trainingFilter.getByTestId('training-filter-week-container')).toBeVisible();
            await trainingFilter.getByTestId('training-filter-week-container').focus();
            await page.keyboard.press('Shift+Tab');

            await expect(trainingFilter.getByTestId('training-filter-location-container')).toBeFocused();
        });
    });
});
