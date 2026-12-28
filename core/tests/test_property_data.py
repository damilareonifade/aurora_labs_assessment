"""The seed files are valid, and mistakes are reported without a database."""
import tempfile
import unittest
from pathlib import Path

from src.db.property_data import DataError, read_files

DEVELOPMENTS = "development,street,completion,features\nA Court,1 Road,2027,\n"
HEADER = "development,unit,home_type,price_ngn,status,quantity\n"


def read(homes: str, developments: str = DEVELOPMENTS):
    with tempfile.TemporaryDirectory() as folder:
        (Path(folder) / "developments.csv").write_text(developments)
        (Path(folder) / "homes.csv").write_text(HEADER + homes, encoding="utf-8-sig")
        return read_files(Path(folder))


class SeedFiles(unittest.TestCase):
    def test_shipped_files_are_valid(self):
        developments, homes = read_files()
        self.assertEqual(len(developments), 6)
        self.assertTrue(homes)

    def test_spreadsheet_formatting_is_accepted(self):
        _, homes = read('A Court,101,Apartment,"₦450,000,000.00",Available,\n')
        self.assertEqual((homes[0].price_ngn, homes[0].status, homes[0].quantity), (450_000_000, "available", 1))

    def test_every_mistake_is_reported_with_its_line(self):
        with self.assertRaises(DataError) as caught:
            read("A Court,101,apartment,,available,\n"
                 "Nowhere,,apartment,5,sold,\n"
                 "A Court,102,castle,5,sold,\n"
                 "A Court,103,apartment,450,000,sold,1\n")
        message = str(caught.exception)
        for expected in ("line 2: ", "price_ngn is needed", "line 3: 'Nowhere'", "line 4: home_type", "line 5: too many cells"):
            self.assertIn(expected, message)

    def test_duplicate_unit_and_empty_development_are_refused(self):
        with self.assertRaisesRegex(DataError, "listed twice"):
            read("A Court,101,apartment,5,sold,\nA Court,101,apartment,5,sold,\n")
        with self.assertRaisesRegex(DataError, "no homes listed for B Court"):
            read("A Court,101,apartment,5,sold,\n", DEVELOPMENTS + "B Court,2 Road,2027,\n")


if __name__ == "__main__":
    unittest.main()
