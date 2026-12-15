public class FindDuplicates {
    public static void main(String [] args){

        int[] arr = {10, 30, 65, 10, 88, 99, 22, 65};

        for(int i=0;i<arr.length;i++){
            for(int j=i+1;j<arr.length;j++){
                if(arr[i] == arr[j]){
                    System.out.print(arr[i] + " ");
                    break;
                }
            }
        }
    }
    
}
