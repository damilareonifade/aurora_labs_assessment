"""What must be removed, and, as important, what must not be."""
import unittest

from src.services.pii import redact, redact_secrets


class Secrets(unittest.TestCase):
    def test_secrets_are_removed(self):
        for text, secret in (
            ("my card is 4111 1111 1111 1111", "4111"),
            ("card 5500-0000-0000-0004 ok", "0004"),
            ("BVN: 22123456789", "22123456789"),
            ("nin is 12345678901", "12345678901"),
            ("here 22123456789", "22123456789"),
            ("account number 0123456789", "0123456789"),
            ("my PIN is 4821", "4821"),
            ("password: hunter2!", "hunter2"),
            ("key sk-ant-api03-abcdefghijklmnop", "abcdefghij"),
        ):
            self.assertNotIn(secret, redact_secrets(text), text)

    def test_property_talk_is_left_alone(self):
        for text in (
            "my budget is 1000000000 naira", "Is ₦1,000,000,000 the penthouse?", "about 450000000",
            "budget 10000000000", "unit 102 of Zahra Court, 175 sqm, 2028",
            "What is the account for delays?", "The password is on your website?",
        ):
            self.assertEqual(redact(text), text)


class Contacts(unittest.TestCase):
    def test_contacts_are_removed_only_from_what_is_kept(self):
        text = "Call me on 0803 123 4567 or +44 20 7946 0958, or ada@example.com"
        self.assertEqual(redact_secrets(text), text)
        self.assertEqual(redact(text), "Call me on [phone removed] or [phone removed], or [email removed]")

    def test_company_contacts_stay(self):
        text = "Call +234 814 206 9558 or write to hello@aurorahills.co."
        self.assertEqual(redact(text), text)


if __name__ == "__main__":
    unittest.main()
