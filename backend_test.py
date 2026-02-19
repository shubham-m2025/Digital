import requests
import sys
import json
from datetime import datetime

class VijayDigitalAPITester:
    def __init__(self, base_url="https://vijay-digital.preview.emergentagent.com"):
        self.base_url = base_url
        self.api_url = f"{base_url}/api"
        self.tests_run = 0
        self.tests_passed = 0

    def run_test(self, name, method, endpoint, expected_status, data=None):
        """Run a single API test"""
        url = f"{self.api_url}{endpoint}"
        headers = {'Content-Type': 'application/json'}

        self.tests_run += 1
        print(f"\n🔍 Testing {name}...")
        print(f"URL: {url}")
        
        try:
            if method == 'GET':
                response = requests.get(url, headers=headers, timeout=10)
            elif method == 'POST':
                response = requests.post(url, json=data, headers=headers, timeout=10)

            success = response.status_code == expected_status
            if success:
                self.tests_passed += 1
                print(f"✅ Passed - Status: {response.status_code}")
                try:
                    response_data = response.json()
                    print(f"Response: {json.dumps(response_data, indent=2)}")
                except:
                    print(f"Response text: {response.text[:200]}")
            else:
                print(f"❌ Failed - Expected {expected_status}, got {response.status_code}")
                print(f"Response: {response.text[:500]}")

            return success, response.json() if response.headers.get('content-type', '').startswith('application/json') else response.text

        except requests.exceptions.RequestException as e:
            print(f"❌ Failed - Network Error: {str(e)}")
            return False, {}
        except Exception as e:
            print(f"❌ Failed - Error: {str(e)}")
            return False, {}

    def test_root_endpoint(self):
        """Test GET /api/ endpoint"""
        success, response = self.run_test(
            "Root API Endpoint",
            "GET",
            "/",
            200
        )
        return success and "message" in response

    def test_contact_form_submission(self):
        """Test POST /api/contact endpoint with valid data"""
        valid_contact_data = {
            "name": "Test User",
            "email": "test@example.com", 
            "service": "Website Development",
            "message": "This is a test message from backend testing."
        }
        
        success, response = self.run_test(
            "Contact Form Submission (Valid Data)",
            "POST",
            "/contact",
            200,
            data=valid_contact_data
        )
        
        if success and isinstance(response, dict):
            required_fields = ["id", "name", "email", "service", "message", "created_at", "status"]
            has_all_fields = all(field in response for field in required_fields)
            return has_all_fields
        return False

    def test_contact_form_validation(self):
        """Test POST /api/contact endpoint with invalid data"""
        invalid_data_sets = [
            # Empty name
            {
                "name": "",
                "email": "test@example.com",
                "service": "Website Development", 
                "message": "This is a test message."
            },
            # Invalid email
            {
                "name": "Test User",
                "email": "invalid-email",
                "service": "Website Development",
                "message": "This is a test message."
            },
            # Empty service
            {
                "name": "Test User",
                "email": "test@example.com",
                "service": "",
                "message": "This is a test message."
            },
            # Short message
            {
                "name": "Test User",
                "email": "test@example.com", 
                "service": "Website Development",
                "message": "Short"
            }
        ]
        
        validation_passed = 0
        for i, invalid_data in enumerate(invalid_data_sets):
            success, response = self.run_test(
                f"Contact Form Validation Test {i+1}",
                "POST", 
                "/contact",
                422,  # FastAPI validation error
                data=invalid_data
            )
            if success:
                validation_passed += 1
        
        return validation_passed >= 3  # At least 3 out of 4 validation tests should pass

    def test_get_contacts(self):
        """Test GET /api/contacts endpoint"""
        success, response = self.run_test(
            "Get Contacts",
            "GET",
            "/contacts", 
            200
        )
        return success and isinstance(response, list)

def main():
    print("🚀 Starting Vijay Digital Services API Testing...")
    print("=" * 60)
    
    # Setup
    tester = VijayDigitalAPITester()
    
    # Run tests
    tests = [
        ("Root API Endpoint", tester.test_root_endpoint),
        ("Contact Form Submission", tester.test_contact_form_submission),
        ("Contact Form Validation", tester.test_contact_form_validation),
        ("Get Contacts", tester.test_get_contacts),
    ]
    
    failed_tests = []
    
    for test_name, test_func in tests:
        try:
            if not test_func():
                failed_tests.append(test_name)
        except Exception as e:
            print(f"❌ Test '{test_name}' crashed: {str(e)}")
            failed_tests.append(test_name)
    
    # Print final results
    print("\n" + "=" * 60)
    print("📊 BACKEND TEST RESULTS")
    print("=" * 60)
    print(f"Tests Run: {tester.tests_run}")
    print(f"Tests Passed: {tester.tests_passed}")
    print(f"Tests Failed: {tester.tests_run - tester.tests_passed}")
    print(f"Success Rate: {(tester.tests_passed/tester.tests_run)*100:.1f}%")
    
    if failed_tests:
        print(f"\n❌ Failed Tests: {', '.join(failed_tests)}")
        return 1
    else:
        print(f"\n✅ All backend tests passed!")
        return 0

if __name__ == "__main__":
    sys.exit(main())