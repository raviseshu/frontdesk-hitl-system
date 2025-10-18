from database import firebase_manager

def main():
    help_requests = firebase_manager.get_data('help_requests')
    print("Help Requests:", help_requests)

    knowledge_base = firebase_manager.get_data('knowledge_base')
    print("Knowledge Base:", knowledge_base)

if __name__ == "__main__":
    main()
